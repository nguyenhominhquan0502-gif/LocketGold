/**
 * LOCKET GOLD VIP - Cloudflare Worker (Photobooth-Only Edition)
 *
 * Chức năng:
 *  - GET  /health                : kiểm tra trạng thái Worker
 *  - GET  /filters               : xem danh sách filterId Photobooth & Khung
 *  - POST /getFilters            : trả danh sách Photobooth & Khung cho Locket app (qua 307 Rewrite)
 *  - GET/POST /generateFilteredImage : nhận ảnh từ Locket, tích lũy 1..4 shot (grid2x2) hoặc 1 shot (frame1x1),
 *                                      gọi Vercel /api/compose để ghép khung và trả link /img/<id><hmac>.jpg
 *  - GET  /img/<id><hmac>.jpg    : trả ảnh đã ghép (poll KV tối đa 45s)
 *
 * Không cần API key AI (không cần SHOPAIKEY_KEY / GEMINI_API_KEY).
 *
 * Secrets cần set:
 *  - IMG_SIGNING_KEY : chuỗi random >= 32 ký tự (ký HMAC URL ảnh)
 *  - COMPOSE_SECRET  : trùng khớp với COMPOSE_SECRET trên Vercel compose-api
 * Vars trong wrangler.toml:
 *  - COMPOSE_URL     : https://<vercel-app>.vercel.app/api/compose
 */

const FRAME_BASE = "https://locket-photobooth.nguyenhominhquan2906.workers.dev/assets/frames/";
const GITHUB_FRAME_BASE = "https://raw.githubusercontent.com/nguyenhominhquan0502-gif/LocketGold/main/assets/frames/";
const CUSTOM_FRAMES_KV_KEY = "custom_frames";
const HIDDEN_FRAMES_KV_KEY = "hidden_frames";
const MAX_FRAME_UPLOAD_BYTES = 10 * 1024 * 1024;

// 19 Photobooth 4 ô (grid2x2) + 17 Khung viền đơn (frame1x1) = 36 mẫu đang sống 100%
const PHOTOBOOTH = {
  // === PHOTOBOOTH 4 Ô (grid2x2) ===
  pb_cortis_4cut:            { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_cortis_4cut.png", name: "Photobooth Cortis", category: "Photobooth 📸" },
  pb_shinchan_4cut:          { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_shinchan_4cut.png", name: "Photobooth Shin-chan 4-Cut", category: "Photobooth 📸" },
  pb_supperman_4cut:         { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_supperman_4cut.png", name: "Photobooth Superman 4-Cut", category: "Photobooth 📸" },
  pb_meo_dang_yeu_4cut:      { layout: "grid2x2", bg: "#ffe4ef", gap: 24, frame: FRAME_BASE + "pb_meo_dang_yeu_4cut.png", name: "Photobooth Mèo Đáng Yêu", category: "Photobooth 📸" },
  pb_cortis_v1:              { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_cortis_v1.png", name: "Photobooth Cortis V1", category: "Photobooth 📸" },
  pb_cortis_v2:              { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_cortis_v2.png", name: "Photobooth Cortis V2", category: "Photobooth 📸" },
  pb_denim_ripped_2x2:       { layout: "grid2x2", bg: "#e0f2fe", gap: 24, frame: FRAME_BASE + "pb_denim_ripped_2x2.png", name: "Photobooth Denim Ripped 2x2", category: "Photobooth 📸" },
  pb_ech_xanh:               { layout: "grid2x2", bg: "#dcfce7", gap: 24, frame: FRAME_BASE + "pb_ech_xanh.png", name: "Photobooth Ếch Xanh", category: "Photobooth 📸" },
  pb_galaxy:                 { layout: "grid2x2", bg: "#1e1b4b", gap: 24, frame: FRAME_BASE + "pb_galaxy.png", name: "Photobooth Galaxy Y2K", category: "Photobooth 📸" },
  pb_holo_4cut:              { layout: "grid2x2", bg: "#ede9fe", gap: 24, frame: FRAME_BASE + "pb_holo_4cut.png", name: "Photobooth Hologram 4-Cut", category: "Photobooth 📸" },
  pb_photobooth_hello_kitty: { layout: "grid2x2", bg: "#fce7f3", gap: 24, frame: FRAME_BASE + "pb_photobooth_hello_kitty.png", name: "Photobooth Hello Kitty Cute", category: "Photobooth 📸" },
  pb_ripped_paper_4cut:      { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_ripped_paper_4cut.png", name: "Photobooth Giấy Xé Ripped", category: "Photobooth 📸" },
  pb_scrapbook_ripped_4cut:  { layout: "grid2x2", bg: "#fef3c7", gap: 24, frame: FRAME_BASE + "pb_scrapbook_ripped_4cut.png", name: "Photobooth Scrapbook Vintage", category: "Photobooth 📸" },
  pb_strawberry:             { layout: "grid2x2", bg: "#ffe4e6", gap: 24, frame: FRAME_BASE + "pb_strawberry.png", name: "Photobooth Dâu Tây Strawberry", category: "Photobooth 📸" },
  pb_trung_bac_thao:         { layout: "grid2x2", bg: "#fef9c3", gap: 24, frame: FRAME_BASE + "pb_trung_bac_thao.png", name: "Photobooth Trứng Bắc Thảo", category: "Photobooth 📸" },
  pb_vien_hello_kitty:       { layout: "grid2x2", bg: "#fce7f3", gap: 24, frame: FRAME_BASE + "pb_vien_hello_kitty.png", name: "Photobooth Viền Hello Kitty", category: "Photobooth 📸" },
  pb_vintage:                { layout: "grid2x2", bg: "#f5f5f4", gap: 24, frame: FRAME_BASE + "pb_vintage.png", name: "Photobooth Vintage Classic", category: "Photobooth 📸" },
  photobooth_4cut:           { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "photobooth_4cut.png", name: "Photobooth 4-Cut Classic", category: "Photobooth 📸" },
  photobooth_cute:           { layout: "grid2x2", bg: "#ffe4ef", gap: 24, frame: FRAME_BASE + "photobooth_cute.png", name: "Photobooth Pastel Cute", category: "Photobooth 📸" },

  // Alias tương thích ID cũ
  frame_berry_days:          { layout: "grid2x2", bg: "#ffe4e6", gap: 24, frame: FRAME_BASE + "pb_strawberry.png", name: "Photobooth Berry Days", category: "Photobooth 📸", alias: true },
  frame_happy_snap:          { layout: "grid2x2", bg: "#f5f5f4", gap: 24, frame: FRAME_BASE + "pb_vintage.png", name: "Photobooth Happy Snap", category: "Photobooth 📸", alias: true },
  frame_sky_diary:           { layout: "grid2x2", bg: "#1e1b4b", gap: 24, frame: FRAME_BASE + "pb_galaxy.png", name: "Photobooth Sky Diary", category: "Photobooth 📸", alias: true },
  frame_classic_pb:          { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "photoboot.png", name: "Photobooth Cổ Điển", category: "Photobooth 📸", alias: true },
  pb_grid_4cut:              { layout: "grid2x2", bg: "#ffffff", gap: 28, frame: null, name: "Photobooth 4 Ô Trắng", category: "Photobooth 📸", alias: true },
  pb_grid_pastel:            { layout: "grid2x2", bg: "#ffe4ef", gap: 32, frame: null, name: "Photobooth 4 Ô Pastel", category: "Photobooth 📸", alias: true },
  pb_grid_black:             { layout: "grid2x2", bg: "#111111", gap: 24, frame: null, name: "Photobooth 4 Ô Đen", category: "Photobooth 📸", alias: true },

  // === KHUNG VIỀN ĐƠN (frame1x1) ===
  pb_single_denim_ripped:             { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "pb_single_denim_ripped.png", name: "Photobooth Denim 1 Ô", category: "Khung Viền 🖼️" },
  pb_single_film_nostalgia:           { layout: "frame1x1", bg: "#111111", inset: 0, frame: FRAME_BASE + "pb_single_film_nostalgia.png", name: "Photobooth Film Nostalgia", category: "Khung Viền 🖼️" },
  pb_single_y2k_silver_holo:          { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "pb_single_y2k_silver_holo.png", name: "Photobooth Y2K Silver Holo", category: "Khung Viền 🖼️" },
  frame_ba_khi:                       { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "frame_ba_khi.png", name: "Khung Bá Khí", category: "Khung Viền 🖼️" },
  hom_nay_an_gi:                      { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "hom_nay_an_gi.png", name: "Hôm Nay Ăn Gì?", category: "Khung Viền 🖼️" },
  khung_anh_o_kitty_v_sao:            { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_anh_o_kitty_v_sao.png", name: "Khung Ô Kitty & Ngôi Sao", category: "Khung Viền 🖼️" },
  khung_doraemon_shinchan_kitty:      { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_doraemon_shinchan_kitty.png", name: "Khung Doraemon & Shinchan", category: "Khung Viền 🖼️" },
  khung_hello_kitty_h_ng_pastel:      { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_hello_kitty_h_ng_pastel.png", name: "Khung Hello Kitty Hồng Pastel", category: "Khung Viền 🖼️" },
  khung_hello_kitty_pastel_ng_t_ng_o: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_hello_kitty_pastel_ng_t_ng_o.png", name: "Khung Hello Kitty Ngọt Ngào", category: "Khung Viền 🖼️" },
  khung_kh_ng_gian_xanh_pastel:       { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_kh_ng_gian_xanh_pastel.png", name: "Khung Không Gian Xanh Pastel", category: "Khung Viền 🖼️" },
  khung_nh_hoa_pastel_vi_n_xanh_m_nh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_hoa_pastel_vi_n_xanh_m_nh.png", name: "Khung Nhành Hoa Pastel Viền Xanh", category: "Khung Viền 🖼️" },
  khung_nh_n_pastel_vi_n_ren:         { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_n_pastel_vi_n_ren.png", name: "Khung Nhẫn Pastel Viền Ren", category: "Khung Viền 🖼️" },
  khung_nh_pastel_vi_n_s_h_i_c_u:     { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_pastel_vi_n_s_h_i_c_u.png", name: "Khung Pastel Sò Hải Cẩu", category: "Khung Viền 🖼️" },
  khung_nh_shin_chan_vi_n_m_nh:       { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_shin_chan_vi_n_m_nh.png", name: "Khung Shinchan Viền Mảnh", category: "Khung Viền 🖼️" },
  khung_nh_vu_ng_m_ng_nh_n_b_c:       { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_vu_ng_m_ng_nh_n_b_c.png", name: "Khung Vương Miện Bạc", category: "Khung Viền 🖼️" },
  khung_vu_ng_ng_i_sao_h_ng_pastel:   { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_vu_ng_ng_i_sao_h_ng_pastel.png", name: "Khung Vương Miện Sao Hồng", category: "Khung Viền 🖼️" },
  khung_xanh_v_tay_sao_v_ng:          { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_xanh_v_tay_sao_v_ng.png", name: "Khung Xanh Vẽ Tay Sao Vàng", category: "Khung Viền 🖼️" }
};

const IMG_HOST_FIELDS = ["imageUrl", "image_url", "inputUrl", "input_url", "url", "downloadUrl", "download_url"];
const FILTER_ID_FIELDS = ["filterId", "filter_id", "filter", "stickerId", "sticker_id", "sticker", "effectId", "effect_id", "styleId", "style_id", "prompt", "type"];
const PB_SESSION_TTL_MS = 120000; // quá 2 phút kể từ shot cuối = session mới
const IMG_POLL_MAX_MS = 45000;
const IMG_POLL_INTERVAL_MS = 600;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    const corsHeaders = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Filter-Id, X-Admin-Secret"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      if (path === "/health") {
        const allMap = await getMergedFramesMap(env);
        const count = Object.keys(allMap).filter((k) => !allMap[k].alias).length;
        return json({
          status: "ok",
          mode: "photobooth-only",
          photobooths: count,
          hasCaptureKV: !!env.CAPTURE,
          hasComposeUrl: !!env.COMPOSE_URL,
          hasSigningKey: !!env.IMG_SIGNING_KEY
        }, corsHeaders);
      }

      if (path === "/filters") {
        const allMap = await getMergedFramesMap(env);
        return json({
          filters: Object.keys(allMap).filter((k) => !allMap[k].alias)
        }, corsHeaders);
      }

      if (path.indexOf("/assets/frames/") === 0) {
        return await serveFrameAsset(env, path, corsHeaders);
      }

      if (path === "/api/frames" && request.method === "GET") {
        return await handleListFrames(env, corsHeaders);
      }

      if (path === "/api/frames" && request.method === "POST") {
        return await handleUploadFrame(request, env, url, corsHeaders);
      }

      if (path.indexOf("/api/frames/") === 0 && request.method === "DELETE") {
        const uid = decodeURIComponent(path.slice("/api/frames/".length));
        return await handleDeleteFrame(request, env, uid, corsHeaders);
      }

      if (path === "/getFilters") {
        const gfAuth = request.headers.get("Authorization") || request.headers.get("authorization") || "";
        if (!/^Bearer\s+[A-Za-z0-9._-]{20,}/.test(gfAuth)) {
          return json({ error: "unauthorized" }, corsHeaders, 401);
        }
        return await handleGetFilters(env, corsHeaders);
      }

      if (path === "/generateFilteredImage") {
        const gAuth = request.headers.get("Authorization") || request.headers.get("authorization") || "";
        if (!/^Bearer\s+[A-Za-z0-9._-]{20,}/.test(gAuth)) {
          return json({ error: "unauthorized" }, corsHeaders, 401);
        }
        const qImg = url.searchParams.get("image_url") || url.searchParams.get("imageUrl");
        if (qImg) {
          return await handleGenerateGet(request, env, url, corsHeaders, ctx, gAuth);
        }
        if (request.method === "POST") {
          return await handleGeneratePost(request, env, url, corsHeaders, ctx, gAuth);
        }
      }

      if (path.indexOf("/img/") === 0) {
        return await serveImage(request, env, path, corsHeaders);
      }

      return json({ error: "not found" }, corsHeaders, 404);
    } catch (_) {
      return json({ error: "photobooth_processing_failed" }, corsHeaders, 500);
    }
  }
};

async function getCustomFramesMap(env) {
  if (!env.CAPTURE) return {};
  try {
    const raw = await env.CAPTURE.get(CUSTOM_FRAMES_KV_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    return {};
  }
}

async function getHiddenFramesSet(env) {
  if (!env.CAPTURE) return new Set();
  try {
    const raw = await env.CAPTURE.get(HIDDEN_FRAMES_KV_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr) : new Set();
  } catch (_) {
    return new Set();
  }
}

async function getMergedFramesMap(env) {
  const [custom, hidden] = await Promise.all([getCustomFramesMap(env), getHiddenFramesSet(env)]);
  const merged = {};
  for (const k of Object.keys(PHOTOBOOTH)) {
    if (!hidden.has(k)) merged[k] = PHOTOBOOTH[k];
  }
  return Object.assign(merged, custom);
}

function isAdminAuthorized(request, env) {
  const expected = env.ADMIN_SECRET || env.COMPOSE_SECRET || "";
  if (!expected) return false;
  const provided = request.headers.get("X-Admin-Secret") || "";
  return timingSafeHex(provided, expected);
}

async function serveFrameAsset(env, path, corsHeaders) {
  const filename = path.slice("/assets/frames/".length);
  if (!/^[a-zA-Z0-9_.-]+\.png$/.test(filename)) {
    return new Response("not found", { status: 404, headers: corsHeaders });
  }
  if (env.CAPTURE) {
    try {
      const buf = await env.CAPTURE.get("frame:" + filename, "arrayBuffer");
      if (buf) {
        return new Response(buf, {
          status: 200,
          headers: Object.assign({
            "Content-Type": "image/png",
            "Cache-Control": "public, max-age=86400"
          }, corsHeaders)
        });
      }
    } catch (_) {}
  }
  try {
    const upstream = await fetch(GITHUB_FRAME_BASE + filename);
    if (upstream.ok) {
      return new Response(upstream.body, {
        status: 200,
        headers: Object.assign({
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=86400"
        }, corsHeaders)
      });
    }
  } catch (_) {}
  return new Response("not found", { status: 404, headers: corsHeaders });
}

async function handleListFrames(env, corsHeaders) {
  const [custom, hidden] = await Promise.all([getCustomFramesMap(env), getHiddenFramesSet(env)]);
  const frames = [];
  for (const uid of Object.keys(custom)) {
    const c = custom[uid];
    frames.push({
      uid: uid,
      name: c.name || uid,
      category: c.category || "Custom ✨",
      layout: c.layout || "grid2x2",
      bg: c.bg || "#ffffff",
      gap: c.gap,
      inset: c.inset,
      frame: c.frame,
      custom: true
    });
  }
  for (const uid of Object.keys(PHOTOBOOTH)) {
    const c = PHOTOBOOTH[uid];
    if (c.alias || !c.frame || custom[uid] || hidden.has(uid)) continue;
    frames.push({
      uid: uid,
      name: c.name || uid,
      category: c.category || "Photobooth 📸",
      layout: c.layout,
      bg: c.bg,
      gap: c.gap,
      inset: c.inset,
      frame: c.frame,
      custom: false
    });
  }
  return json({ frames: frames }, corsHeaders);
}

async function handleUploadFrame(request, env, url, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  if (!env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }
  let form = null;
  try {
    form = await request.formData();
  } catch (_) {
    return json({ error: "invalid_form_data" }, corsHeaders, 400);
  }
  const file = form.get("file");
  const uid = String(form.get("uid") || "").trim().toLowerCase();
  const name = String(form.get("name") || "").trim();
  const layout = String(form.get("layout") || "grid2x2") === "frame1x1" ? "frame1x1" : "grid2x2";
  const bg = /^#[0-9a-fA-F]{6}$/.test(String(form.get("bg") || "")) ? String(form.get("bg")) : "#ffffff";
  const gap = Math.max(0, Math.min(120, parseInt(form.get("gap") || "24", 10) || 24));
  const inset = Math.max(0, Math.min(200, parseInt(form.get("inset") || "0", 10) || 0));

  if (!/^[a-z0-9_]{2,48}$/.test(uid)) {
    return json({ error: "invalid_uid" }, corsHeaders, 400);
  }
  if (!name || name.length > 60) {
    return json({ error: "invalid_name" }, corsHeaders, 400);
  }
  if (!file || typeof file.arrayBuffer !== "function") {
    return json({ error: "missing_file" }, corsHeaders, 400);
  }
  const ab = await file.arrayBuffer();
  if (ab.byteLength === 0 || ab.byteLength > MAX_FRAME_UPLOAD_BYTES) {
    return json({ error: "invalid_file_size" }, corsHeaders, 400);
  }

  const filename = uid + ".png";
  await env.CAPTURE.put("frame:" + filename, ab);

  const custom = await getCustomFramesMap(env);
  const frameUrl = url.origin + "/assets/frames/" + filename;
  const item = {
    layout: layout,
    bg: bg,
    gap: layout === "grid2x2" ? gap : undefined,
    inset: layout === "frame1x1" ? inset : undefined,
    frame: frameUrl,
    name: name,
    category: layout === "grid2x2" ? "Photobooth 📸" : "Khung Viền 🖼️",
    custom: true,
    createdAt: Date.now()
  };
  custom[uid] = item;
  await env.CAPTURE.put(CUSTOM_FRAMES_KV_KEY, JSON.stringify(custom));

  const hidden = await getHiddenFramesSet(env);
  if (hidden.has(uid)) {
    hidden.delete(uid);
    await env.CAPTURE.put(HIDDEN_FRAMES_KV_KEY, JSON.stringify(Array.from(hidden)));
  }

  return json({ ok: true, frame: Object.assign({ uid: uid }, item) }, corsHeaders);
}

async function handleDeleteFrame(request, env, uid, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  if (!env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }
  if (!/^[a-z0-9_]{2,48}$/.test(uid)) {
    return json({ error: "invalid_uid" }, corsHeaders, 400);
  }
  const [custom, hidden] = await Promise.all([getCustomFramesMap(env), getHiddenFramesSet(env)]);
  if (custom[uid]) {
    delete custom[uid];
    await env.CAPTURE.put(CUSTOM_FRAMES_KV_KEY, JSON.stringify(custom));
    await env.CAPTURE.delete("frame:" + uid + ".png");
    return json({ ok: true, deleted: uid, type: "custom" }, corsHeaders);
  }
  if (PHOTOBOOTH[uid] && !PHOTOBOOTH[uid].alias && !hidden.has(uid)) {
    hidden.add(uid);
    await env.CAPTURE.put(HIDDEN_FRAMES_KV_KEY, JSON.stringify(Array.from(hidden)));
    return json({ ok: true, deleted: uid, type: "builtin" }, corsHeaders);
  }
  return json({ error: "not_found" }, corsHeaders, 404);
}

function buildDefaultFilterList(allMap) {
  const src = allMap || PHOTOBOOTH;
  const list = [];
  for (const uid of Object.keys(src)) {
    const cfg = src[uid];
    if (cfg.alias || !cfg.frame) continue;
    list.push({
      uid: uid,
      id: uid,
      name: cfg.name,
      category: cfg.category,
      prompt: uid,
      style: "cutout",
      type: "normal",
      filterType: "cutout",
      overlay: true,
      imageUrl: cfg.frame,
      iconUrl: cfg.frame,
      overlayImageUrl: cfg.frame,
      overlayImageURL: cfg.frame,
      colors: ["#FF758C", "#FF7EB3"],
      captureButtonColors: ["#FF758C", "#FF7EB3"],
      icon: {
        url: cfg.frame,
        iconUrl: cfg.frame,
        remoteImage: cfg.frame,
        sfSymbol: cfg.layout === "grid2x2" ? "square.grid.2x2" : "photo.artframe",
        symbol: cfg.layout === "grid2x2" ? "square.grid.2x2" : "photo.artframe",
        emoji: ""
      },
      outputUrl: null,
      productUrl: null,
      textColor: "#FFFFFF",
      referenceImages: [],
      requires_gold: false,
      requiresGold: false,
      is_gold: false,
      isGold: false,
      unlocked: true,
      is_unlocked: true,
      isUnlocked: true,
      free: true,
      allowsTryFilter: true,
      allows_try_filter: true,
      tryButtonEnabled: true,
      try_button_enabled: true
    });
  }
  return list;
}

async function handleGetFilters(env, corsHeaders) {
  const allMap = await getMergedFramesMap(env);
  let filters = null;
  if (env.FILTERS_JSON_URL) {
    try {
      const r = await fetch(env.FILTERS_JSON_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
      if (r.ok) {
        const arr = await r.json();
        if (Array.isArray(arr) && arr.length > 0) filters = arr;
      }
    } catch (_) {}
  }
  if (!filters) filters = buildDefaultFilterList(allMap);

  const data = { filters: filters, friend_filters: [] };
  return new Response(JSON.stringify({ result: { data: data, status: 200 }, data: data, status: 200 }), {
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
  });
}

function pickField(body, fields) {
  const containers = [body, body && body.data];
  for (let c = 0; c < containers.length; c++) {
    const obj = containers[c];
    if (!obj || typeof obj !== "object") continue;
    for (let i = 0; i < fields.length; i++) {
      const v = obj[fields[i]];
      if (typeof v === "string" && v.trim()) return v.trim();
    }
  }
  return "";
}

function isLocketBucket(b) {
  return typeof b === "string" && /^locket[-_]/i.test(b);
}

function isAllowedImageUrl(u) {
  try {
    const h = new URL(u);
    if (h.protocol !== "https:") return false;
    const host = h.hostname;
    const pathname = h.pathname || "";
    if (host === "firebasestorage.googleapis.com") {
      const m = pathname.match(/^\/v0\/b\/([^/]+)\/o\//);
      return !!m && isLocketBucket(decodeURIComponent(m[1]));
    }
    if (host === "storage.googleapis.com") {
      const seg = pathname.match(/^\/([^/]+)\//);
      return !!seg && isLocketBucket(decodeURIComponent(seg[1]));
    }
    if (host.endsWith(".storage.googleapis.com")) {
      return isLocketBucket(host.replace(".storage.googleapis.com", ""));
    }
    if (host === "locketcamera.com" || host.endsWith(".locketcamera.com")) return true;
  } catch (_) {}
  return false;
}

function photoboothConfig(filterId, allMap) {
  if (!filterId) return null;
  const src = allMap || PHOTOBOOTH;
  if (src[filterId]) return src[filterId];
  const id = String(filterId).toLowerCase();
  if (/(pb_single|_single_|_single$|single_|^khung_|^frame_ba_khi|hom_nay_an_gi)/.test(id)) {
    return { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: null };
  }
  if (/(4cut|2x2|photobooth|^pb_)/.test(id)) {
    return { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: null };
  }
  return null;
}

function wantsStreamFrom(request) {
  return /text\/event-stream/i.test(request.headers.get("Accept") || "");
}

function nativeFilterResponse(outputUrl, corsHeaders, wantsStream) {
  if (wantsStream) {
    const sse = "data: " + JSON.stringify({ result: { outputUrl: outputUrl } }) + "\n\n";
    return new Response(sse, {
      headers: Object.assign({ "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
    });
  }
  const al = {
    outputUrl: outputUrl,
    output_url: outputUrl,
    url: outputUrl,
    imageUrl: outputUrl,
    image_url: outputUrl,
    status: 200
  };
  const result = Object.assign({ quota_blocked: false, short_id: "LKG" }, al, { data: Object.assign({}, al) });
  return new Response(JSON.stringify({ result: result }), {
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
  });
}

async function handleGeneratePost(request, env, url, corsHeaders, ctx, auth) {
  let raw = "";
  try { raw = await request.text(); } catch (_) {}
  let body = null;
  try { body = JSON.parse(raw); } catch (_) {}
  if (!body || typeof body !== "object") {
    return json({ error: "unparsed_format" }, corsHeaders, 400);
  }
  const imageUrl = pickField(body, IMG_HOST_FIELDS);
  const filterId = pickField(body, FILTER_ID_FIELDS);
  return handlePhotoboothFilter(env, url, corsHeaders, ctx, imageUrl, filterId, wantsStreamFrom(request), auth);
}

async function handleGenerateGet(request, env, url, corsHeaders, ctx, auth) {
  const q = url.searchParams;
  const imageUrl = q.get("image_url") || q.get("imageUrl") || "";
  const filterId = q.get("filter_id") || q.get("filterId") || q.get("prompt") || "";
  return handlePhotoboothFilter(env, url, corsHeaders, ctx, imageUrl, filterId, wantsStreamFrom(request), auth);
}

async function sessionKeyFromAuth(auth) {
  const m = /Bearer\s+([A-Za-z0-9._-]+)/.exec(auth || "");
  if (!m) return null;
  try {
    const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(m[1]));
    const b = new Uint8Array(h);
    let hex = "";
    for (let i = 0; i < b.length; i++) hex += b[i].toString(16).padStart(2, "0");
    return hex.slice(0, 32);
  } catch (_) {
    return null;
  }
}

async function handlePhotoboothFilter(env, url, corsHeaders, ctx, imageUrl, filterId, wantsStream, auth) {
  const allMap = await getMergedFramesMap(env);
  const cfg = photoboothConfig(filterId, allMap) || PHOTOBOOTH.photobooth_4cut;
  if (!imageUrl || !isAllowedImageUrl(imageUrl)) {
    return json({ error: "image_missing" }, corsHeaders, 400);
  }
  if (!env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }

  let cells = [imageUrl];
  if (cfg.layout === "grid2x2") {
    const skh = await sessionKeyFromAuth(auth);
    if (skh) {
      const safeFilter = String(filterId || "photobooth_4cut").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 48);
      const skey = "pbsess:" + skh + ":" + safeFilter;
      const prev = await env.CAPTURE.get(skey);
      let acc = [];
      if (prev) {
        try {
          const o = JSON.parse(prev);
          if (o && Array.isArray(o.cells) && (Date.now() - o.ts) < PB_SESSION_TTL_MS && o.cells.length < 4) {
            acc = o.cells;
          }
        } catch (_) {}
      }
      acc.push(imageUrl);
      cells = acc.slice(0, 4);
      if (cells.length >= 4) {
        try { await env.CAPTURE.delete(skey); } catch (_) {}
      } else {
        try { await env.CAPTURE.put(skey, JSON.stringify({ cells: cells, ts: Date.now() }), { expirationTtl: 300 }); } catch (_) {}
      }
    }
  }

  const spec = {
    layout: cfg.layout,
    cells: cells,
    bg: cfg.bg,
    gap: cfg.gap,
    inset: cfg.inset,
    frame: cfg.frame || undefined
  };

  const id = crypto.randomUUID().replace(/-/g, "");
  const token = await signImgId(env, id);
  if (!token) return json({ error: "signing_unavailable" }, corsHeaders, 500);

  const outUrl = url.origin + "/img/" + id + token + ".jpg";
  if (ctx && ctx.waitUntil) ctx.waitUntil(composeToId(env, id, spec));
  else await composeToId(env, id, spec);

  return nativeFilterResponse(outUrl, corsHeaders, wantsStream);
}

async function composeToId(env, id, spec) {
  if (!env.COMPOSE_URL) {
    try { await env.CAPTURE.put("img:" + id, "ERR:no_compose_url", { expirationTtl: 300 }); } catch (_) {}
    return;
  }
  const ac = new AbortController();
  const to = setTimeout(() => ac.abort(), 25000);
  try {
    const r = await fetch(env.COMPOSE_URL, {
      method: "POST",
      signal: ac.signal,
      headers: {
        "Content-Type": "application/json",
        "X-Compose-Secret": env.COMPOSE_SECRET || ""
      },
      body: JSON.stringify(spec)
    });
    clearTimeout(to);
    if (!r.ok) {
      try { await env.CAPTURE.put("img:" + id, "ERR:compose_" + r.status, { expirationTtl: 300 }); } catch (_) {}
      return;
    }
    const buf = await r.arrayBuffer();
    await env.CAPTURE.put("img:" + id, arrayBufferToBase64(buf), { expirationTtl: 900 });
  } catch (_) {
    clearTimeout(to);
    try { await env.CAPTURE.put("img:" + id, "ERR:compose_exc", { expirationTtl: 300 }); } catch (_) {}
  }
}

async function signImgId(env, id) {
  const secret = env.IMG_SIGNING_KEY;
  if (!secret) return null;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("img:" + id));
  const b = new Uint8Array(sig);
  let hex = "";
  for (let i = 0; i < b.length; i++) hex += b[i].toString(16).padStart(2, "0");
  return hex.slice(0, 24);
}

function timingSafeHex(a, b) {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

async function serveImage(request, env, path, corsHeaders) {
  if (!env.CAPTURE) return new Response("storage unavailable", { status: 500 });
  const raw = path.replace("/img/", "").replace(/\.jpg$/, "");
  const m = raw.match(/^([0-9a-f]{32})([0-9a-f]{24})$/);
  if (!m) return new Response("not found", { status: 404, headers: { ...corsHeaders } });

  const id = m[1];
  const token = m[2];
  const expected = await signImgId(env, id);
  if (!expected || !timingSafeHex(token, expected)) {
    return new Response("not found", { status: 404, headers: { ...corsHeaders } });
  }

  const deadline = Date.now() + IMG_POLL_MAX_MS;
  while (true) {
    const v = await env.CAPTURE.get("img:" + id);
    if (v) {
      if (v.indexOf("ERR:") === 0) {
        return new Response("compose failed", { status: 502, headers: { ...corsHeaders } });
      }
      const bytes = base64ToArrayBuffer(v);
      let ct = "image/jpeg";
      if (v.indexOf("iVBOR") === 0) ct = "image/png";
      else if (v.indexOf("UklGR") === 0) ct = "image/webp";
      return new Response(bytes, {
        status: 200,
        headers: {
          "Content-Type": ct,
          "Cache-Control": "public, max-age=600",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
    if (Date.now() > deadline) {
      return new Response("timeout", { status: 504, headers: { ...corsHeaders } });
    }
    await new Promise((res) => setTimeout(res, IMG_POLL_INTERVAL_MS));
  }
}

function json(data, corsHeaders, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}
