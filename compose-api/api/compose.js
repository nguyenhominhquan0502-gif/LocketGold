const crypto = require("crypto");
const sharp = require("sharp");

const CANVAS_SIZE = 1080;
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const DEFAULT_ALLOWED_FRAME_HOSTS = [
  "locket-photobooth.nguyenhominhquan2906.workers.dev",
  "filter.phong200614.workers.dev",
  "raw.githubusercontent.com",
  "cdn.jsdelivr.net"
];

function timingSafeMatch(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isLocketBucket(bucket) {
  return typeof bucket === "string" && /^locket[-_]/i.test(bucket);
}

function isAllowedCellUrl(u) {
  try {
    const h = new URL(u);
    if (h.protocol !== "https:") return false;
    const host = h.hostname.toLowerCase();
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
    if (host === "locketcamera.com" || host.endsWith(".locketcamera.com")) {
      return true;
    }
  } catch (_) {}
  return false;
}

function isAllowedFrameUrl(u) {
  try {
    const h = new URL(u);
    if (h.protocol !== "https:") return false;
    const host = h.hostname.toLowerCase();
    const extra = (process.env.ALLOWED_FRAME_HOSTS || "")
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
    const allowed = DEFAULT_ALLOWED_FRAME_HOSTS.concat(extra);
    return allowed.some((d) => host === d || host.endsWith("." + d));
  } catch (_) {}
  return false;
}

function parseHexColor(hex) {
  if (typeof hex !== "string") return { r: 255, g: 255, b: 255, alpha: 1 };
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return { r: 255, g: 255, b: 255, alpha: 1 };
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
    alpha: 1
  };
}

async function fetchBuffer(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const len = parseInt(res.headers.get("content-length") || "0", 10);
    if (len > MAX_IMAGE_BYTES) throw new Error("Image too large");
    const ab = await res.arrayBuffer();
    if (ab.byteLength > MAX_IMAGE_BYTES) throw new Error("Image too large");
    return Buffer.from(ab);
  } finally {
    clearTimeout(timer);
  }
}

module.exports = async function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({ status: "ok", service: "locket-photobooth-compose" });
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const expectedSecret = process.env.COMPOSE_SECRET || "";
  if (expectedSecret) {
    const provided = req.headers["x-compose-secret"] || "";
    if (!timingSafeMatch(String(provided), expectedSecret)) {
      return res.status(401).json({ error: "unauthorized" });
    }
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      return res.status(400).json({ error: "invalid_json" });
    }
  }
  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "invalid_body" });
  }

  const allowedLayouts = new Set(["frame1x1", "grid1x2", "grid2x1", "grid2x2", "grid2x3"]);
  const layout = allowedLayouts.has(body.layout) ? body.layout : "frame1x1";
  const maxCells = layout === "grid2x3" ? 6 : layout === "grid2x2" ? 4 : (layout === "grid1x2" || layout === "grid2x1") ? 2 : 1;
  const cells = Array.isArray(body.cells) ? body.cells.slice(0, maxCells) : [];
  if (cells.length === 0) {
    return res.status(400).json({ error: "missing_cells" });
  }
  for (const c of cells) {
    if (typeof c !== "string" || !isAllowedCellUrl(c)) {
      return res.status(400).json({ error: "unsafe_cell_url" });
    }
  }

  const frameUrl = typeof body.frame === "string" && body.frame.trim() ? body.frame.trim() : null;
  if (frameUrl && !isAllowedFrameUrl(frameUrl)) {
    return res.status(400).json({ error: "unsafe_frame_url" });
  }

  const bg = parseHexColor(body.bg || "#ffffff");
  const gap = Math.max(0, Math.min(120, Number.isFinite(Number(body.gap)) ? Number(body.gap) : 24));
  const inset = Math.max(0, Math.min(200, Number.isFinite(Number(body.inset)) ? Number(body.inset) : 0));

  try {
    const cellBuffers = await Promise.all(cells.map((u) => fetchBuffer(u)));
    const composites = [];

    if (layout === "grid2x3") {
      const stripW = 720;
      const offsetX = Math.floor((CANVAS_SIZE - stripW) / 2);
      const cellW = Math.floor((stripW - gap * 3) / 2);
      const cellH = Math.floor((CANVAS_SIZE - gap * 4) / 3);
      for (let i = 0; i < cellBuffers.length && i < 6; i++) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const left = offsetX + gap + col * (cellW + gap);
        const top = gap + row * (cellH + gap);
        const resized = await sharp(cellBuffers[i])
          .rotate()
          .resize(cellW, cellH, { fit: "cover", position: "centre" })
          .toBuffer();
        composites.push({ input: resized, left, top });
      }
    } else if (layout === "grid2x2") {
      const cellSize = Math.floor((CANVAS_SIZE - gap * 3) / 2);
      const positions = [
        { left: gap, top: gap },
        { left: gap * 2 + cellSize, top: gap },
        { left: gap, top: gap * 2 + cellSize },
        { left: gap * 2 + cellSize, top: gap * 2 + cellSize }
      ];
      for (let i = 0; i < cellBuffers.length && i < 4; i++) {
        const resized = await sharp(cellBuffers[i])
          .rotate()
          .resize(cellSize, cellSize, { fit: "cover", position: "centre" })
          .toBuffer();
        composites.push({ input: resized, left: positions[i].left, top: positions[i].top });
      }
    } else if (layout === "grid1x2") {
      const marginX = 60;
      const marginY = 80;
      const cellW = Math.floor((CANVAS_SIZE - marginX * 2 - gap) / 2);
      const cellH = CANVAS_SIZE - marginY * 2;
      const positions = [
        { left: marginX, top: marginY },
        { left: marginX + cellW + gap, top: marginY }
      ];
      for (let i = 0; i < cellBuffers.length && i < 2; i++) {
        const resized = await sharp(cellBuffers[i])
          .rotate()
          .resize(cellW, cellH, { fit: "cover", position: "centre" })
          .toBuffer();
        composites.push({ input: resized, left: positions[i].left, top: positions[i].top });
      }
    } else if (layout === "grid2x1") {
      const marginX = 80;
      const marginY = 60;
      const cellW = CANVAS_SIZE - marginX * 2;
      const cellH = Math.floor((CANVAS_SIZE - marginY * 2 - gap) / 2);
      const positions = [
        { left: marginX, top: marginY },
        { left: marginX, top: marginY + cellH + gap }
      ];
      for (let i = 0; i < cellBuffers.length && i < 2; i++) {
        const resized = await sharp(cellBuffers[i])
          .rotate()
          .resize(cellW, cellH, { fit: "cover", position: "centre" })
          .toBuffer();
        composites.push({ input: resized, left: positions[i].left, top: positions[i].top });
      }
    } else {
      const innerSize = CANVAS_SIZE - inset * 2;
      const resized = await sharp(cellBuffers[0])
        .rotate()
        .resize(innerSize, innerSize, { fit: "cover", position: "centre" })
        .toBuffer();
      composites.push({ input: resized, left: inset, top: inset });
    }

    if (frameUrl) {
      const frameBuf = await fetchBuffer(frameUrl);
      const resizedFrame = await sharp(frameBuf)
        .resize(CANVAS_SIZE, CANVAS_SIZE, { fit: "fill" })
        .png()
        .toBuffer();
      composites.push({ input: resizedFrame, left: 0, top: 0 });
    }

    const out = await sharp({
      create: {
        width: CANVAS_SIZE,
        height: CANVAS_SIZE,
        channels: 4,
        background: bg
      }
    })
      .composite(composites)
      .jpeg({ quality: 90, mozjpeg: true })
      .toBuffer();

    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(out);
  } catch (err) {
    return res.status(502).json({ error: "compose_failed", detail: err.message });
  }
};
