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
const MUSIC_TRACKS_KV_KEY = "music_tracks";
const APPROVED_USERS_KV_KEY = "approved_users";
const LOCKET_TOKEN_KV_KEY = "locket_lookup_token";
const LOCKET_APPCHECK_KV_KEY = "locket_appcheck_token";
const LOCKET_REFRESH_KV_KEY = "locket_refresh_token";
const LOCKET_FIREBASE_KEY = "AIzaSyCQngaaXQIfJaH0aS2l7REgIjD7nL431So";
const MAX_FRAME_UPLOAD_BYTES = 10 * 1024 * 1024;
const MAX_MUSIC_UPLOAD_BYTES = 15 * 1024 * 1024;
const MAX_MUSIC_DURATION_SEC = 300;
let _lastTok = "";
let _lastTokAt = 0;
let _lastAc = "";
let _lastAcAt = 0;
let _usersCache = null;
let _usersCacheAt = 0;

// 19 Photobooth 4 ô (grid2x2) + 17 Khung viền đơn (frame1x1) = 36 mẫu đang sống 100%
const PHOTOBOOTH = {
  // === PHOTOBOOTH 4 Ô (grid2x2) ===
  pb_cortis_4cut: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_cortis_4cut.png", name: "Photobooth Cortis", category: "Photobooth 📸" },
  pb_shinchan_4cut: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_shinchan_4cut.png", name: "Photobooth Shin-chan 4-Cut", category: "Photobooth 📸" },
  pb_supperman_4cut: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_supperman_4cut.png", name: "Photobooth Superman 4-Cut", category: "Photobooth 📸" },
  pb_meo_dang_yeu_4cut: { layout: "grid2x2", bg: "#ffe4ef", gap: 24, frame: FRAME_BASE + "pb_meo_dang_yeu_4cut.png", name: "Photobooth Mèo Đáng Yêu", category: "Photobooth 📸" },
  pb_cortis_v1: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_cortis_v1.png", name: "Photobooth Cortis V1", category: "Photobooth 📸" },
  pb_cortis_v2: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_cortis_v2.png", name: "Photobooth Cortis V2", category: "Photobooth 📸" },
  pb_denim_ripped_2x2: { layout: "grid2x2", bg: "#e0f2fe", gap: 24, frame: FRAME_BASE + "pb_denim_ripped_2x2.png", name: "Photobooth Denim Ripped 2x2", category: "Photobooth 📸" },
  pb_ech_xanh: { layout: "grid2x2", bg: "#dcfce7", gap: 24, frame: FRAME_BASE + "pb_ech_xanh.png", name: "Photobooth Ếch Xanh", category: "Photobooth 📸" },
  pb_galaxy: { layout: "grid2x2", bg: "#1e1b4b", gap: 24, frame: FRAME_BASE + "pb_galaxy.png", name: "Photobooth Galaxy Y2K", category: "Photobooth 📸" },
  pb_holo_4cut: { layout: "grid2x2", bg: "#ede9fe", gap: 24, frame: FRAME_BASE + "pb_holo_4cut.png", name: "Photobooth Hologram 4-Cut", category: "Photobooth 📸" },
  pb_photobooth_hello_kitty: { layout: "grid2x2", bg: "#fce7f3", gap: 24, frame: FRAME_BASE + "pb_photobooth_hello_kitty.png", name: "Photobooth Hello Kitty Cute", category: "Photobooth 📸" },
  pb_ripped_paper_4cut: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "pb_ripped_paper_4cut.png", name: "Photobooth Giấy Xé Ripped", category: "Photobooth 📸" },
  pb_scrapbook_ripped_4cut: { layout: "grid2x2", bg: "#fef3c7", gap: 24, frame: FRAME_BASE + "pb_scrapbook_ripped_4cut.png", name: "Photobooth Scrapbook Vintage", category: "Photobooth 📸" },
  pb_strawberry: { layout: "grid2x2", bg: "#ffe4e6", gap: 24, frame: FRAME_BASE + "pb_strawberry.png", name: "Photobooth Dâu Tây Strawberry", category: "Photobooth 📸" },
  pb_trung_bac_thao: { layout: "grid2x2", bg: "#fef9c3", gap: 24, frame: FRAME_BASE + "pb_trung_bac_thao.png", name: "Photobooth Trứng Bắc Thảo", category: "Photobooth 📸" },
  pb_vien_hello_kitty: { layout: "grid2x2", bg: "#fce7f3", gap: 24, frame: FRAME_BASE + "pb_vien_hello_kitty.png", name: "Photobooth Viền Hello Kitty", category: "Photobooth 📸" },
  pb_vintage: { layout: "grid2x2", bg: "#f5f5f4", gap: 24, frame: FRAME_BASE + "pb_vintage.png", name: "Photobooth Vintage Classic", category: "Photobooth 📸" },
  photobooth_4cut: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "photobooth_4cut.png", name: "Photobooth 4-Cut Classic", category: "Photobooth 📸" },
  photobooth_cute: { layout: "grid2x2", bg: "#ffe4ef", gap: 24, frame: FRAME_BASE + "photobooth_cute.png", name: "Photobooth Pastel Cute", category: "Photobooth 📸" },

  // Alias tương thích ID cũ
  frame_berry_days: { layout: "grid2x2", bg: "#ffe4e6", gap: 24, frame: FRAME_BASE + "pb_strawberry.png", name: "Photobooth Berry Days", category: "Photobooth 📸", alias: true },
  frame_happy_snap: { layout: "grid2x2", bg: "#f5f5f4", gap: 24, frame: FRAME_BASE + "pb_vintage.png", name: "Photobooth Happy Snap", category: "Photobooth 📸", alias: true },
  frame_sky_diary: { layout: "grid2x2", bg: "#1e1b4b", gap: 24, frame: FRAME_BASE + "pb_galaxy.png", name: "Photobooth Sky Diary", category: "Photobooth 📸", alias: true },
  frame_classic_pb: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "photoboot.png", name: "Photobooth Cổ Điển", category: "Photobooth 📸", alias: true },
  pb_grid_4cut: { layout: "grid2x2", bg: "#ffffff", gap: 28, frame: null, name: "Photobooth 4 Ô Trắng", category: "Photobooth 📸", alias: true },
  pb_grid_pastel: { layout: "grid2x2", bg: "#ffe4ef", gap: 32, frame: null, name: "Photobooth 4 Ô Pastel", category: "Photobooth 📸", alias: true },
  pb_grid_black: { layout: "grid2x2", bg: "#111111", gap: 24, frame: null, name: "Photobooth 4 Ô Đen", category: "Photobooth 📸", alias: true },

  // === KHUNG VIỀN ĐƠN (frame1x1) ===
  pb_single_denim_ripped: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "pb_single_denim_ripped.png", name: "Photobooth Denim 1 Ô", category: "Khung Viền 🖼️" },
  pb_single_film_nostalgia: { layout: "frame1x1", bg: "#111111", inset: 0, frame: FRAME_BASE + "pb_single_film_nostalgia.png", name: "Photobooth Film Nostalgia", category: "Khung Viền 🖼️" },
  pb_single_y2k_silver_holo: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "pb_single_y2k_silver_holo.png", name: "Photobooth Y2K Silver Holo", category: "Khung Viền 🖼️" },
  frame_ba_khi: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "frame_ba_khi.png", name: "Khung Bá Khí", category: "Khung Viền 🖼️" },
  hom_nay_an_gi: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "hom_nay_an_gi.png", name: "Hôm Nay Ăn Gì?", category: "Khung Viền 🖼️" },
  khung_anh_o_kitty_v_sao: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_anh_o_kitty_v_sao.png", name: "Khung Ô Kitty & Ngôi Sao", category: "Khung Viền 🖼️" },
  khung_doraemon_shinchan_kitty: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_doraemon_shinchan_kitty.png", name: "Khung Doraemon & Shinchan", category: "Khung Viền 🖼️" },
  khung_hello_kitty_h_ng_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_hello_kitty_h_ng_pastel.png", name: "Khung Hello Kitty Hồng Pastel", category: "Khung Viền 🖼️" },
  khung_hello_kitty_pastel_ng_t_ng_o: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_hello_kitty_pastel_ng_t_ng_o.png", name: "Khung Hello Kitty Ngọt Ngào", category: "Khung Viền 🖼️" },
  khung_kh_ng_gian_xanh_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_kh_ng_gian_xanh_pastel.png", name: "Khung Không Gian Xanh Pastel", category: "Khung Viền 🖼️" },
  khung_nh_hoa_pastel_vi_n_xanh_m_nh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_hoa_pastel_vi_n_xanh_m_nh.png", name: "Khung Nhành Hoa Pastel Viền Xanh", category: "Khung Viền 🖼️" },
  khung_nh_n_pastel_vi_n_ren: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_n_pastel_vi_n_ren.png", name: "Khung Nhẫn Pastel Viền Ren", category: "Khung Viền 🖼️" },
  khung_nh_pastel_vi_n_s_h_i_c_u: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_pastel_vi_n_s_h_i_c_u.png", name: "Khung Pastel Sò Hải Cẩu", category: "Khung Viền 🖼️" },
  khung_nh_shin_chan_vi_n_m_nh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_shin_chan_vi_n_m_nh.png", name: "Khung Shinchan Viền Mảnh", category: "Khung Viền 🖼️" },
  khung_nh_vu_ng_m_ng_nh_n_b_c: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_nh_vu_ng_m_ng_nh_n_b_c.png", name: "Khung Vương Miện Bạc", category: "Khung Viền 🖼️" },
  khung_vu_ng_ng_i_sao_h_ng_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_vu_ng_ng_i_sao_h_ng_pastel.png", name: "Khung Vương Miện Sao Hồng", category: "Khung Viền 🖼️" },
  khung_xanh_v_tay_sao_v_ng: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "khung_xanh_v_tay_sao_v_ng.png", name: "Khung Xanh Vẽ Tay Sao Vàng", category: "Khung Viền 🖼️" },
  kl_cao_tho_rung_hoa_xanh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_cao_tho_rung_hoa_xanh.png", name: "Cáo & Thỏ Rừng Hoa Xanh", category: "Khung Viền 🖼️" },
  kl_kuromi_pochacco_trang_den: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_kuromi_pochacco_trang_den.png", name: "Kuromi & Pochacco Trắng Đen", category: "Khung Viền 🖼️" },
  kl_my_melody_no_hong_ngot_ngao: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_my_melody_no_hong_ngot_ngao.png", name: "My Melody Nơ Hồng Ngọt Ngào", category: "Khung Viền 🖼️" },
  kl_no_ruy_bang_hong_toi_gian: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_no_ruy_bang_hong_toi_gian.png", name: "Nơ Ruy Băng Hồng Tối Giản", category: "Khung Viền 🖼️" },
  kl_we_bare_bears_ba_anh_em_gau: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_we_bare_bears_ba_anh_em_gau.png", name: "We Bare Bears Ba Anh Em Gấu", category: "Khung Viền 🖼️" },
  kl_gau_con_meo_no_tim_trang: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_gau_con_meo_no_tim_trang.png", name: "Gấu Con & Mèo Nơ Tím Trắng", category: "Khung Viền 🖼️" },
  kl_tho_trang_no_hong_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_tho_trang_no_hong_pastel.png", name: "Thỏ Trắng Nơ Hồng Pastel", category: "Khung Viền 🖼️" },
  kl_meo_den_kuromi_no_trang: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_meo_den_kuromi_no_trang.png", name: "Mèo Đen Kuromi Nơ Trắng", category: "Khung Viền 🖼️" },
  kl_hoa_hong_trai_tim_vien_hong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hoa_hong_trai_tim_vien_hong.png", name: "Hoa Hồng & Trái Tim Viền Hồng", category: "Khung Viền 🖼️" },
  kl_hello_kitty_dau_tay_no_hong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hello_kitty_dau_tay_no_hong.png", name: "Hello Kitty Dâu Tây Nơ Hồng", category: "Khung Viền 🖼️" },
  kl_kuromi_cinnamoroll_no_hong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_kuromi_cinnamoroll_no_hong.png", name: "Kuromi & Cinnamoroll Nơ Hồng", category: "Khung Viền 🖼️" },
  kl_tho_con_gau_nau_tra_sua: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_tho_con_gau_nau_tra_sua.png", name: "Thỏ Con, Gấu Nâu & Trà Sữa", category: "Khung Viền 🖼️" },
  kl_shin_chan_khung_long_xanh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_khung_long_xanh.png", name: "Shin-chan & Khủng Long Xanh", category: "Khung Viền 🖼️" },
  kl_tho_hong_dam_may_dang_yeu: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_tho_hong_dam_may_dang_yeu.png", name: "Thỏ Hồng Đám Mây Đáng Yêu", category: "Khung Viền 🖼️" },
  kl_doraemon_nobita_tuoi_tho: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_doraemon_nobita_tuoi_tho.png", name: "Doraemon & Nobita Tuổi Thơ", category: "Khung Viền 🖼️" },
  kl_chiikawa_ban_be_de_thuong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_chiikawa_ban_be_de_thuong.png", name: "Chiikawa & Bạn Bè Dễ Thương", category: "Khung Viền 🖼️" },
  kl_hello_kitty_hoa_anh_dao_hong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hello_kitty_hoa_anh_dao_hong.png", name: "Hello Kitty Hoa Anh Đào Hồng", category: "Khung Viền 🖼️" },
  kl_shin_chan_no_tim_hong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_no_tim_hong.png", name: "Shin-chan Nơ Tim Hồng", category: "Khung Viền 🖼️" },
  kl_sanrio_kuromi_melody_tim: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_sanrio_kuromi_melody_tim.png", name: "Sanrio Kuromi & Melody Tím", category: "Khung Viền 🖼️" },
  kl_cinnamoroll_xanh_trang_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_cinnamoroll_xanh_trang_pastel.png", name: "Cinnamoroll Xanh Trắng Pastel", category: "Khung Viền 🖼️" },
  kl_shin_chan_cam_trai_de_thuong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_cam_trai_de_thuong.png", name: "Shin-chan Cắm Trại Dễ Thương", category: "Khung Viền 🖼️" },
  kl_hello_kitty_banh_ngot_no_hong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hello_kitty_banh_ngot_no_hong.png", name: "Hello Kitty Bánh Ngọt Nơ Hồng", category: "Khung Viền 🖼️" },
  kl_trai_tim_hong_dam_may_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_trai_tim_hong_dam_may_pastel.png", name: "Trái Tim Hồng Đám Mây Pastel", category: "Khung Viền 🖼️" },
  kl_meo_hong_ruy_bang_tim: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_meo_hong_ruy_bang_tim.png", name: "Mèo Hồng & Ruy Băng Tím", category: "Khung Viền 🖼️" },
  kl_spongebob_bikini_bottom: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_spongebob_bikini_bottom.png", name: "SpongeBob & Bikini Bottom", category: "Khung Viền 🖼️" },
  kl_cun_corgi_gau_truc_panda: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_cun_corgi_gau_truc_panda.png", name: "Cún Corgi & Gấu Trúc Panda", category: "Khung Viền 🖼️" },
  kl_vien_cau_vong_neon_ruc_ro: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_vien_cau_vong_neon_ruc_ro.png", name: "Viền Cầu Vồng Neon Rực Rỡ", category: "Khung Viền 🖼️" },
  kl_chuoi_vang_kawaii_vui_nhon: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_chuoi_vang_kawaii_vui_nhon.png", name: "Chuối Vàng Kawaii Vui Nhộn", category: "Khung Viền 🖼️" },
  kl_hello_kitty_vien_hong_ruc_ro: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hello_kitty_vien_hong_ruc_ro.png", name: "Hello Kitty Viền Hồng Rực Rỡ", category: "Khung Viền 🖼️" },
  kl_gau_nau_mua_thu_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_gau_nau_mua_thu_pastel.png", name: "Gấu Nâu Mùa Thu Pastel", category: "Khung Viền 🖼️" },
  kl_cinnamoroll_xanh_duong_ngot: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_cinnamoroll_xanh_duong_ngot.png", name: "Cinnamoroll Xanh Dương Ngọt", category: "Khung Viền 🖼️" },
  kl_one_piece_luffy_dai_chien: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_one_piece_luffy_dai_chien.png", name: "One Piece Luffy Đại Chiến", category: "Khung Viền 🖼️" },
  kl_doraemon_phep_thuat_xanh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_doraemon_phep_thuat_xanh.png", name: "Doraemon Phép Thuật Xanh", category: "Khung Viền 🖼️" },
  kl_hello_kitty_co_dien_toi_gian: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hello_kitty_co_dien_toi_gian.png", name: "Hello Kitty Cổ Điển Tối Giản", category: "Khung Viền 🖼️" },
  kl_one_piece_luffy_gear_5_tim: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_one_piece_luffy_gear_5_tim.png", name: "One Piece Luffy Gear 5 Tím", category: "Khung Viền 🖼️" },
  kl_free_fire_booyah_ruc_lua: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_free_fire_booyah_ruc_lua.png", name: "Free Fire Booyah Rực Lửa", category: "Khung Viền 🖼️" },
  kl_shin_chan_hoi_ban_than: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_hoi_ban_than.png", name: "Shin-chan Hội Bạn Thân", category: "Khung Viền 🖼️" },
  kl_luffy_gear_5_trang_tim: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_luffy_gear_5_trang_tim.png", name: "Luffy Gear 5 Trắng Tím", category: "Khung Viền 🖼️" },
  kl_bo_toc_do_mixi_vui_nhon: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_bo_toc_do_mixi_vui_nhon.png", name: "Bộ Tộc Độ Mixi Vui Nhộn", category: "Khung Viền 🖼️" },
  kl_cun_con_banh_ngot_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_cun_con_banh_ngot_pastel.png", name: "Cún Con & Bánh Ngọt Pastel", category: "Khung Viền 🖼️" },
  kl_be_meo_gau_nau_cau_vong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_be_meo_gau_nau_cau_vong.png", name: "Bé Mèo, Gấu Nâu & Cầu Vồng", category: "Khung Viền 🖼️" },
  kl_dau_tay_gau_bong_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_dau_tay_gau_bong_pastel.png", name: "Dâu Tây & Gấu Bông Pastel", category: "Khung Viền 🖼️" },
  kl_hoa_anh_dao_sakura_cong_torii: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hoa_anh_dao_sakura_cong_torii.png", name: "Hoa Anh Đào Sakura & Cổng Torii", category: "Khung Viền 🖼️" },
  kl_doraemon_hay_yeu_ban_than: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_doraemon_hay_yeu_ban_than.png", name: "Doraemon Hãy Yêu Bản Thân", category: "Khung Viền 🖼️" },
  kl_shin_chan_bach_tuyet: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_bach_tuyet.png", name: "Shin-chan & Bạch Tuyết", category: "Khung Viền 🖼️" },
  kl_gau_nau_nho_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_gau_nau_nho_pastel.png", name: "Gấu Nâu Nhỏ Pastel", category: "Khung Viền 🖼️" },
  kl_capybara_chill_cam_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_capybara_chill_cam_pastel.png", name: "Capybara Chill Cam Pastel", category: "Khung Viền 🖼️" },
  kl_gau_bong_ca_phe_vintage: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_gau_bong_ca_phe_vintage.png", name: "Gấu Bông & Cà Phê Vintage", category: "Khung Viền 🖼️" },
  kl_khung_instagram_toi_gian: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_khung_instagram_toi_gian.png", name: "Khung Instagram Tối Giản", category: "Khung Viền 🖼️" },
  kl_cinnamoroll_thien_than_xanh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_cinnamoroll_thien_than_xanh.png", name: "Cinnamoroll Thiên Thần Xanh", category: "Khung Viền 🖼️" },
  kl_gojo_satoru_jujutsu_kaisen: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_gojo_satoru_jujutsu_kaisen.png", name: "Gojo Satoru Jujutsu Kaisen", category: "Khung Viền 🖼️" },
  kl_lionel_messi_goat_10: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_lionel_messi_goat_10.png", name: "Lionel Messi GOAT 10", category: "Khung Viền 🖼️" },
  kl_mua_dong_tuyet_roi_xanh: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_mua_dong_tuyet_roi_xanh.png", name: "Mùa Đông Tuyết Rơi Xanh", category: "Khung Viền 🖼️" },
  kl_tham_tu_lung_danh_conan: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_tham_tu_lung_danh_conan.png", name: "Thám Tử Lừng Danh Conan", category: "Khung Viền 🖼️" },
  kl_shin_chan_but_chi_vang: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_but_chi_vang.png", name: "Shin-chan Bút Chì Vàng", category: "Khung Viền 🖼️" },
  kl_phi_hanh_gia_vu_tru_kawaii: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_phi_hanh_gia_vu_tru_kawaii.png", name: "Phi Hành Gia Vũ Trụ Kawaii", category: "Khung Viền 🖼️" },
  kl_meo_den_hoa_hong_do: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_meo_den_hoa_hong_do.png", name: "Mèo Đen & Hoa Hồng Đỏ", category: "Khung Viền 🖼️" },
  kl_tho_hong_no_tim_de_thuong: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_tho_hong_no_tim_de_thuong.png", name: "Thỏ Hồng & Nơ Tim Dễ Thương", category: "Khung Viền 🖼️" },
  kl_chu_meo_xanh_dam_may: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_chu_meo_xanh_dam_may.png", name: "Chú Mèo Xanh Đám Mây", category: "Khung Viền 🖼️" },
  kl_dragon_ball_songoku_super_saiyan: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_dragon_ball_songoku_super_saiyan.png", name: "Dragon Ball Songoku Super Saiyan", category: "Khung Viền 🖼️" },
  kl_conan_kid_1412_chibi: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_conan_kid_1412_chibi.png", name: "Conan & Kid 1412 Chibi", category: "Khung Viền 🖼️" },
  kl_vien_chien_binh_do_vang_vip: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_vien_chien_binh_do_vang_vip.png", name: "Viền Chiến Binh Đỏ Vàng VIP", category: "Khung Viền 🖼️" },
  kl_vien_cong_nghe_do_bac_gaming: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_vien_cong_nghe_do_bac_gaming.png", name: "Viền Công Nghệ Đỏ Bạc Gaming", category: "Khung Viền 🖼️" },
  kl_gau_truc_tre_xanh_kawaii: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_gau_truc_tre_xanh_kawaii.png", name: "Gấu Trúc & Tre Xanh Kawaii", category: "Khung Viền 🖼️" },
  kl_tho_hong_trai_tim_kawaii: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_tho_hong_trai_tim_kawaii.png", name: "Thỏ Hồng Trái Tim Kawaii", category: "Khung Viền 🖼️" },
  kl_heo_hong_pastel_dang_yeu: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_heo_hong_pastel_dang_yeu.png", name: "Heo Hồng Pastel Đáng Yêu", category: "Khung Viền 🖼️" },
  kl_shin_chan_cau_vong_sticker: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_shin_chan_cau_vong_sticker.png", name: "Shin-chan Cầu Vồng Sticker", category: "Khung Viền 🖼️" },
  kl_meo_cam_banh_quy_ngot: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_meo_cam_banh_quy_ngot.png", name: "Mèo Cam & Bánh Quy Ngọt", category: "Khung Viền 🖼️" },
  kl_hello_kitty_shin_chan_pastel: { layout: "frame1x1", bg: "#ffffff", inset: 0, frame: FRAME_BASE + "kl_hello_kitty_shin_chan_pastel.png", name: "Hello Kitty × Shin-chan Pastel", category: "Khung Viền 🖼️" },
  fh_2x2_basic_1: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_basic_1.png", name: "Basic 1 (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_basic_2: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_basic_2.png", name: "Basic 2 (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_basic_3: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_basic_3.png", name: "Basic 3 (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_basic_4: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_basic_4.png", name: "Basic 4 (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_basic_5: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_basic_5.png", name: "Basic 5 (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_basic_photobooth: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_basic_photobooth.png", name: "Basic Photobooth (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_matcha: { layout: "grid2x2", bg: "#dcfce7", gap: 24, frame: FRAME_BASE + "fh_2x2_matcha.png", name: "Matcha (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_sweet_moments: { layout: "grid2x2", bg: "#fce7f3", gap: 24, frame: FRAME_BASE + "fh_2x2_sweet_moments.png", name: "Sweet Moments (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_cream_soda: { layout: "grid2x2", bg: "#fef3c7", gap: 24, frame: FRAME_BASE + "fh_2x2_cream_soda.png", name: "Cream Soda (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_retro_windows: { layout: "grid2x2", bg: "#e5e7eb", gap: 24, frame: FRAME_BASE + "fh_2x2_retro_windows.png", name: "Retro Windows (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_magazine: { layout: "grid2x2", bg: "#ffffff", gap: 24, frame: FRAME_BASE + "fh_2x2_magazine.png", name: "Magazine (4 Ô)", category: "Photobooth 📸" },
  fh_2x2_camera_landscape: { layout: "grid2x2", bg: "#111111", gap: 24, frame: FRAME_BASE + "fh_2x2_camera_landscape.png", name: "Camera Landscape (4 Ô)", category: "Photobooth 📸" },
  fh_2x3_basic_1: { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: FRAME_BASE + "fh_2x3_basic_1.png", name: "Basic 1 (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_basic_2: { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: FRAME_BASE + "fh_2x3_basic_2.png", name: "Basic 2 (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_basic_3: { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: FRAME_BASE + "fh_2x3_basic_3.png", name: "Basic 3 (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_basic_4: { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: FRAME_BASE + "fh_2x3_basic_4.png", name: "Basic 4 (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_basic_5: { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: FRAME_BASE + "fh_2x3_basic_5.png", name: "Basic 5 (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_basic_6: { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: FRAME_BASE + "fh_2x3_basic_6.png", name: "Basic 6 (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_loopy: { layout: "grid2x3", bg: "#fce7f3", gap: 18, frame: FRAME_BASE + "fh_2x3_loopy.png", name: "Loopy (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_shinosuke: { layout: "grid2x3", bg: "#fef3c7", gap: 18, frame: FRAME_BASE + "fh_2x3_shinosuke.png", name: "Shin-chan (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_hellokitty: { layout: "grid2x3", bg: "#fce7f3", gap: 18, frame: FRAME_BASE + "fh_2x3_hellokitty.png", name: "Hello Kitty (6 Ô)", category: "Photobooth 6 Ô 📸" },
  fh_2x3_y2k: { layout: "grid2x3", bg: "#e0f2fe", gap: 18, frame: FRAME_BASE + "fh_2x3_y2k.png", name: "Y2K (6 Ô)", category: "Photobooth 6 Ô 📸" },
  pb_2cut_white: { layout: "grid1x2", bg: "#ffffff", gap: 40, frame: FRAME_BASE + "pb_2cut_white.png", name: "2 Ảnh Dọc Trắng Basic", category: "Photobooth 2 Ô 📸" },
  pb_2cut_black: { layout: "grid1x2", bg: "#111111", gap: 40, frame: FRAME_BASE + "pb_2cut_black.png", name: "2 Ảnh Dọc Đen Minimal", category: "Photobooth 2 Ô 📸" },
  pb_2cut_pastel_pink: { layout: "grid1x2", bg: "#fce7f3", gap: 40, frame: FRAME_BASE + "pb_2cut_pastel_pink.png", name: "2 Ảnh Dọc Hồng Pastel", category: "Photobooth 2 Ô 📸" },
  pb_2cut_baby_blue: { layout: "grid1x2", bg: "#e0f2fe", gap: 40, frame: FRAME_BASE + "pb_2cut_baby_blue.png", name: "2 Ảnh Dọc Xanh Pastel", category: "Photobooth 2 Ô 📸" },
  pb_2cut_cream: { layout: "grid1x2", bg: "#fef3c7", gap: 40, frame: FRAME_BASE + "pb_2cut_cream.png", name: "2 Ảnh Dọc Kem Vintage", category: "Photobooth 2 Ô 📸" },
  pb_2cut_matcha: { layout: "grid1x2", bg: "#dcfce7", gap: 40, frame: FRAME_BASE + "pb_2cut_matcha.png", name: "2 Ảnh Dọc Matcha", category: "Photobooth 2 Ô 📸" },
  pb_2cut_h_white: { layout: "grid2x1", bg: "#ffffff", gap: 40, frame: FRAME_BASE + "pb_2cut_h_white.png", name: "2 Ảnh Ngang Trắng Basic", category: "Photobooth 2 Ô 📸" },
  pb_2cut_h_black: { layout: "grid2x1", bg: "#111111", gap: 40, frame: FRAME_BASE + "pb_2cut_h_black.png", name: "2 Ảnh Ngang Đen Minimal", category: "Photobooth 2 Ô 📸" },
  pb_2cut_h_pastel_pink: { layout: "grid2x1", bg: "#fce7f3", gap: 40, frame: FRAME_BASE + "pb_2cut_h_pastel_pink.png", name: "2 Ảnh Ngang Hồng Pastel", category: "Photobooth 2 Ô 📸" },
  pb_2cut_h_baby_blue: { layout: "grid2x1", bg: "#e0f2fe", gap: 40, frame: FRAME_BASE + "pb_2cut_h_baby_blue.png", name: "2 Ảnh Ngang Xanh Pastel", category: "Photobooth 2 Ô 📸" },
  pb_2cut_h_cream: { layout: "grid2x1", bg: "#fef3c7", gap: 40, frame: FRAME_BASE + "pb_2cut_h_cream.png", name: "2 Ảnh Ngang Kem Vintage", category: "Photobooth 2 Ô 📸" },
  pb_2cut_h_matcha: { layout: "grid2x1", bg: "#dcfce7", gap: 40, frame: FRAME_BASE + "pb_2cut_h_matcha.png", name: "2 Ảnh Ngang Matcha", category: "Photobooth 2 Ô 📸" },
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
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Filter-Id, X-Admin-Secret, X-Locket-Token, X-Locket-AppCheck"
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

      if (path.indexOf("/assets/music/") === 0) {
        return await serveMusicAsset(env, path, corsHeaders);
      }

      if (path === "/api/music-tracks" && request.method === "GET") {
        return await handleListMusicTracks(env, corsHeaders);
      }

      if (path === "/api/music-tracks" && request.method === "POST") {
        return await handleUploadMusicTrack(request, env, url, corsHeaders);
      }

      if (path.indexOf("/api/music-tracks/") === 0 && request.method === "DELETE") {
        const trackId = decodeURIComponent(path.slice("/api/music-tracks/".length));
        return await handleDeleteMusicTrack(request, env, trackId, corsHeaders);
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

      if (path === "/api/check-access" && request.method === "GET") {
        return await handleCheckAccess(request, url, env, corsHeaders, ctx);
      }

      if (path === "/api/users" && request.method === "GET") {
        return await handleListUsers(request, env, corsHeaders);
      }

      if (path === "/api/users/approve" && request.method === "POST") {
        return await handleApproveUser(request, env, corsHeaders);
      }

      if (path.indexOf("/api/users/") === 0 && request.method === "DELETE") {
        const key = decodeURIComponent(path.slice("/api/users/".length));
        return await handleKickUser(request, env, key, corsHeaders);
      }

      if (path === "/api/locket-lookup" && request.method === "POST") {
        return await handleLocketLookup(request, env, corsHeaders);
      }

      if (path === "/getFilters") {
        const gfAuth = request.headers.get("Authorization") || request.headers.get("authorization") || "";
        if (!/^Bearer\s+[A-Za-z0-9._-]{20,}/.test(gfAuth)) {
          return json({ error: "unauthorized" }, corsHeaders, 401);
        }
        const gfUid = decodeJwtUid(gfAuth);
        if (gfUid) {
          if (ctx && ctx.waitUntil) ctx.waitUntil(cacheLocketToken(env, gfAuth));
          let allowed = await isUserApproved(env, gfUid, "");
          if (!allowed) {
            await backfillPendingUsersWithToken(env, gfAuth);
            allowed = await isUserApproved(env, gfUid, "");
          }
          if (!allowed) {
            const emptyData = { filters: [], friend_filters: [] };
            return new Response(JSON.stringify({ result: { data: emptyData, status: 200 }, data: emptyData, status: 200 }), {
              headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, corsHeaders)
            });
          }
        }
        return await handleGetFilters(env, corsHeaders);
      }

      if (path === "/generateFilteredImage") {
        const gAuth = request.headers.get("Authorization") || request.headers.get("authorization") || "";
        if (!/^Bearer\s+[A-Za-z0-9._-]{20,}/.test(gAuth)) {
          return json({ error: "unauthorized" }, corsHeaders, 401);
        }
        const gUid = decodeJwtUid(gAuth);
        if (gUid) {
          if (ctx && ctx.waitUntil) ctx.waitUntil(cacheLocketToken(env, gAuth));
          let allowed = await isUserApproved(env, gUid, "");
          if (!allowed) {
            await backfillPendingUsersWithToken(env, gAuth);
            allowed = await isUserApproved(env, gUid, "");
          }
          if (!allowed) {
            return json({ error: "not_activated" }, corsHeaders, 403);
          }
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

function decodeJwtUid(auth) {
  try {
    const m = /Bearer\s+([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\./.exec(auth || "");
    if (!m) return "";
    const b64 = m[2].replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64 + "===".slice((b64.length + 3) % 4);
    const payload = JSON.parse(atob(pad));
    return String(payload.user_id || payload.sub || "").trim();
  } catch (_) {
    return "";
  }
}

async function cacheLocketToken(env, auth, appCheck) {
  if (!env.CAPTURE) return;
  const now = Date.now();
  if (auth) {
    const m = /Bearer\s+([A-Za-z0-9._-]{20,})/.exec(auth);
    if (m && (m[1] !== _lastTok || (now - _lastTokAt) > 1500000)) {
      _lastTok = m[1];
      _lastTokAt = now;
      try { await env.CAPTURE.put(LOCKET_TOKEN_KV_KEY, m[1], { expirationTtl: 3000 }); } catch (_) {}
    }
  }
  if (appCheck && String(appCheck).length > 20) {
    const ac = String(appCheck).trim();
    if (ac !== _lastAc || (now - _lastAcAt) > 1500000) {
      _lastAc = ac;
      _lastAcAt = now;
      try { await env.CAPTURE.put(LOCKET_APPCHECK_KV_KEY, ac, { expirationTtl: 3000 }); } catch (_) {}
    }
  }
}

function hasSupabase(env) {
  return !!(env && env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
}

function supabaseHeaders(env, prefer) {
  const h = {
    "Content-Type": "application/json",
    "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
    "Authorization": "Bearer " + env.SUPABASE_SERVICE_ROLE_KEY
  };
  if (prefer) h["Prefer"] = prefer;
  return h;
}

async function getApprovedUsersList(env, skipCache) {
  if (hasSupabase(env)) {
    const now = Date.now();
    if (!skipCache && _usersCache && (now - _usersCacheAt) < 10000) {
      return _usersCache;
    }
    try {
      const baseUrl = env.SUPABASE_URL.replace(/\/+$/, "");
      const r = await fetch(baseUrl + "/rest/v1/approved_users?select=*&order=approved_at.desc", {
        headers: supabaseHeaders(env)
      });
      if (r.ok) {
        const rows = await r.json();
        const mapped = Array.isArray(rows) ? rows.map((row) => ({
          username: String(row.username || "").trim().toLowerCase(),
          uid: String(row.uid || "").trim(),
          name: String(row.name || "").trim(),
          avatar: String(row.avatar || "").trim(),
          approvedAt: Number(row.approved_at || 0)
        })) : [];
        _usersCache = mapped;
        _usersCacheAt = now;
        return mapped;
      }
    } catch (_) {}
  }
  if (!env.CAPTURE) return [];
  try {
    const raw = await env.CAPTURE.get(APPROVED_USERS_KV_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

async function upsertSupabaseUser(env, entry) {
  if (!hasSupabase(env)) return false;
  _usersCache = null;
  _usersCacheAt = 0;
  try {
    const baseUrl = env.SUPABASE_URL.replace(/\/+$/, "");
    const row = {
      username: entry.username || entry.uid,
      uid: entry.uid || "",
      name: entry.name || "",
      avatar: entry.avatar || "",
      approved_at: entry.approvedAt || Date.now()
    };
    const r = await fetch(baseUrl + "/rest/v1/approved_users?on_conflict=username", {
      method: "POST",
      headers: supabaseHeaders(env, "resolution=merge-duplicates,return=minimal"),
      body: JSON.stringify(row)
    });
    return r.ok;
  } catch (_) {
    return false;
  }
}

async function deleteSupabaseUser(env, target) {
  if (!hasSupabase(env)) return false;
  _usersCache = null;
  _usersCacheAt = 0;
  try {
    const baseUrl = env.SUPABASE_URL.replace(/\/+$/, "");
    const q = encodeURIComponent(target);
    const r = await fetch(baseUrl + "/rest/v1/approved_users?or=(username.eq." + q + ",uid.eq." + q + ")", {
      method: "DELETE",
      headers: supabaseHeaders(env)
    });
    return r.ok;
  } catch (_) {
    return false;
  }
}

async function saveApprovedUsersList(env, list) {
  _usersCache = null;
  _usersCacheAt = 0;
  if (hasSupabase(env)) {
    for (const entry of list) {
      await upsertSupabaseUser(env, entry);
    }
    return;
  }
  if (env.CAPTURE) {
    await env.CAPTURE.put(APPROVED_USERS_KV_KEY, JSON.stringify(list));
  }
}

async function backfillPendingUsersWithToken(env, authHeaderOrToken) {
  if (!env.CAPTURE) return false;
  const list = await getApprovedUsersList(env);
  const pending = list.filter((item) => item.username && !item.uid);
  if (pending.length === 0) return false;

  let tok = String(authHeaderOrToken || "").replace(/^Bearer\s+/i, "").trim();
  if (!tok) {
    try { tok = (await env.CAPTURE.get(LOCKET_TOKEN_KV_KEY)) || ""; } catch (_) { }
  }
  if (!tok) {
    tok = await refreshLocketIdToken(env);
  }
  if (!tok) return false;

  let changed = false;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (!item.username || item.uid) continue;
    try {
      const { r, j } = await fetchLocketUser(tok, item.username, env);
      if (r.ok && (!j.result || !j.result.status || j.result.status === 200)) {
        const u = (j.result && j.result.data) || j.data || j.result || j;
        if (u && u.uid) {
          const fullName = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
          list[i] = {
            username: String(u.username || item.username).trim().toLowerCase(),
            uid: String(u.uid).trim(),
            name: fullName || item.name || item.username,
            avatar: u.profile_picture_url || item.avatar || "",
            approvedAt: item.approvedAt || Date.now()
          };
          changed = true;
        }
      }
    } catch (_) { }
  }
  if (changed) {
    await saveApprovedUsersList(env, list);
  }
  return changed;
}

async function isUserApproved(env, uid, username) {
  const list = await getApprovedUsersList(env);
  const u = String(username || "").trim().toLowerCase();
  const id = String(uid || "").trim();
  if (!u && !id) return false;
  let matchedIdx = -1;
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const iu = String(item.username || "").trim().toLowerCase();
    const iid = String(item.uid || "").trim();
    if ((u && iu && iu === u) || (id && iid && iid === id)) {
      matchedIdx = i;
      break;
    }
  }
  if (matchedIdx >= 0) {
    const m = list[matchedIdx];
    let updated = false;
    if (id && !m.uid) { m.uid = id; updated = true; }
    if (u && !m.username) { m.username = u; updated = true; }
    if (updated) {
      if (hasSupabase(env)) await upsertSupabaseUser(env, m);
      else if (env.CAPTURE) { try { await saveApprovedUsersList(env, list); } catch (_) { } }
    }
  }
  return matchedIdx >= 0;
}

async function handleCheckAccess(request, url, env, corsHeaders, ctx) {
  const locketTok = request.headers.get("X-Locket-Token") || "";
  const locketAppCheck = request.headers.get("X-Locket-AppCheck") || "";
  if (locketTok || locketAppCheck) {
    if (ctx && ctx.waitUntil) ctx.waitUntil(cacheLocketToken(env, locketTok, locketAppCheck));
    else await cacheLocketToken(env, locketTok, locketAppCheck);
  }
  const uid = String(url.searchParams.get("uid") || "").trim();
  const username = String(url.searchParams.get("username") || "").trim().toLowerCase();
  let allowed = await isUserApproved(env, uid, username);
  if (!allowed && uid) {
    const changed = await backfillPendingUsersWithToken(env, locketTok);
    if (changed) {
      allowed = await isUserApproved(env, uid, username);
    }
  }
  const payload = { allowed: allowed, uid: uid, username: username };
  if (allowed && url.searchParams.get("include_frames") === "1") {
    const [custom, hidden] = await Promise.all([getCustomFramesMap(env), getHiddenFramesSet(env)]);
    payload.hiddenFrames = Array.from(hidden);
    payload.customFrames = buildDefaultFilterList(custom);
  }
  return json(payload, corsHeaders);
}

async function handleListUsers(request, env, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  const users = await getApprovedUsersList(env, true);
  return json({ users: users, backend: hasSupabase(env) ? "supabase" : "kv" }, corsHeaders);
}

async function handleApproveUser(request, env, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  if (!hasSupabase(env) && !env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }
  let body = null;
  try { body = await request.json(); } catch (_) { }
  if (!body || typeof body !== "object") {
    return json({ error: "invalid_body" }, corsHeaders, 400);
  }
  let username = String(body.username || "").trim().toLowerCase().replace(/^@/, "");
  let uid = String(body.uid || "").trim();
  let name = String(body.name || "").trim();
  let avatar = String(body.avatar || "").trim();
  if (!username && !uid) {
    return json({ error: "missing_username_or_uid" }, corsHeaders, 400);
  }
  if (username && !uid) {
    try {
      let tok = (await env.CAPTURE.get(LOCKET_TOKEN_KV_KEY)) || "";
      if (!tok) tok = await refreshLocketIdToken(env);
      if (tok) {
        const { r, j } = await fetchLocketUser(tok, username, env);
        if (r.ok && (!j.result || !j.result.status || j.result.status === 200)) {
          const u = (j.result && j.result.data) || j.data || j.result || j;
          if (u && u.uid) {
            uid = String(u.uid).trim();
            const fullName = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
            if (fullName) name = fullName;
            if (u.profile_picture_url) avatar = u.profile_picture_url;
          }
        }
      }
    } catch (_) { }
  }
  const list = await getApprovedUsersList(env);
  const idx = list.findIndex((x) => {
    const xu = String(x.username || "").trim().toLowerCase();
    const xid = String(x.uid || "").trim();
    return (username && xu === username) || (uid && xid === uid);
  });
  const entry = {
    username: username || (idx >= 0 ? list[idx].username : ""),
    uid: uid || (idx >= 0 ? list[idx].uid : ""),
    name: name || (idx >= 0 ? list[idx].name : ""),
    avatar: avatar || (idx >= 0 ? list[idx].avatar : ""),
    approvedAt: Date.now()
  };
  if (idx >= 0) list[idx] = entry;
  else list.unshift(entry);
  if (hasSupabase(env)) {
    await upsertSupabaseUser(env, entry);
  } else {
    await saveApprovedUsersList(env, list);
  }
  return json({ ok: true, user: entry }, corsHeaders);
}

async function handleKickUser(request, env, key, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  if (!hasSupabase(env) && !env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }
  const target = String(key || "").trim().toLowerCase();
  if (!target) return json({ error: "invalid_key" }, corsHeaders, 400);
  const list = await getApprovedUsersList(env, true);
  const next = list.filter((x) => {
    const xu = String(x.username || "").trim().toLowerCase();
    const xid = String(x.uid || "").trim().toLowerCase();
    return xu !== target && xid !== target;
  });
  if (next.length === list.length) {
    return json({ error: "not_found" }, corsHeaders, 404);
  }
  if (hasSupabase(env)) {
    await deleteSupabaseUser(env, target);
  } else {
    await saveApprovedUsersList(env, next);
  }
  return json({ ok: true, deleted: target }, corsHeaders);
}

async function refreshLocketIdToken(env) {
  let rt = env.LOCKET_REFRESH_TOKEN || "";
  if (!rt && env.CAPTURE) {
    try { rt = (await env.CAPTURE.get(LOCKET_REFRESH_KV_KEY)) || ""; } catch (_) { }
  }
  if (!rt) return "";
  try {
    const res = await fetch("https://securetoken.googleapis.com/v1/token?key=" + LOCKET_FIREBASE_KEY, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "X-Ios-Bundle-Identifier": "com.locket.Locket"
      },
      body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(rt)
    });
    const j = await res.json().catch(() => ({}));
    if (res.ok && j.id_token) {
      if (env.CAPTURE) {
        try { await env.CAPTURE.put(LOCKET_TOKEN_KV_KEY, j.id_token, { expirationTtl: 3000 }); } catch (_) { }
        if (j.refresh_token) {
          try { await env.CAPTURE.put(LOCKET_REFRESH_KV_KEY, j.refresh_token); } catch (_) { }
        }
      }
      return j.id_token;
    }
  } catch (_) { }
  return "";
}

async function fetchLocketUser(token, username, env) {
  const hdrs = {
    "Accept": "*/*",
    "Authorization": "Bearer " + token,
    "Content-Type": "application/json",
    "X-Client-Version": "iOS/FirebaseSDK/10.23.1/FirebaseCore-iOS",
    "X-Firebase-GMPID": "1:641029076083:ios:cc8eb46290d69b234fa606",
    "X-Ios-Bundle-Identifier": "com.locket.Locket"
  };
  if (env && env.CAPTURE) {
    try {
      const ac = await env.CAPTURE.get(LOCKET_APPCHECK_KV_KEY);
      if (ac) hdrs["X-Firebase-AppCheck"] = ac;
    } catch (_) {}
  }
  const r = await fetch("https://api.locketcamera.com/getUserByUsername", {
    method: "POST",
    headers: hdrs,
    body: JSON.stringify({ data: { username: username } })
  });
  const j = await r.json().catch(() => ({}));
  return { r, j };
}

async function handleLocketLookup(request, env, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  let body = null;
  try { body = await request.json(); } catch (_) { }
  if (!body || typeof body !== "object") {
    return json({ error: "invalid_body" }, corsHeaders, 400);
  }
  const username = String(body.username || "").trim().replace(/^@/, "");
  if (!username) {
    return json({ error: "missing_username" }, corsHeaders, 400);
  }
  let token = String(body.token || "").trim().replace(/^Bearer\s+/i, "");
  const email = String(body.email || "").trim();
  const password = String(body.password || "");

  if (!token && email && password) {
    const authRes = await fetch("https://www.googleapis.com/identitytoolkit/v3/relyingparty/verifyPassword?key=" + LOCKET_FIREBASE_KEY, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Ios-Bundle-Identifier": "com.locket.Locket"
      },
      body: JSON.stringify({ email: email, password: password, returnSecureToken: true, clientType: "CLIENT_TYPE_IOS" })
    });
    const authJson = await authRes.json().catch(() => ({}));
    if (!authRes.ok || !authJson.idToken) {
      return json({ error: "locket_login_failed", detail: authJson.error && authJson.error.message ? authJson.error.message : "invalid_credentials" }, corsHeaders, 400);
    }
    token = authJson.idToken;
    if (authJson.refreshToken && env.CAPTURE) {
      try { await env.CAPTURE.put(LOCKET_REFRESH_KV_KEY, authJson.refreshToken); } catch (_) { }
    }
  }

  if (!token && env.CAPTURE) {
    try { token = (await env.CAPTURE.get(LOCKET_TOKEN_KV_KEY)) || ""; } catch (_) { }
  }
  if (!token) {
    token = await refreshLocketIdToken(env);
  }

  if (!token) {
    return json({ error: "missing_locket_token", detail: "Chưa có token tra cứu. Hãy mở app Locket (có bật module) 1 lần hoặc nhập Email/Pass 1 lần để lưu tự động." }, corsHeaders, 400);
  }

  if (env.CAPTURE) {
    try { await env.CAPTURE.put(LOCKET_TOKEN_KV_KEY, token, { expirationTtl: 3000 }); } catch (_) { }
  }

  let { r, j } = await fetchLocketUser(token, username, env);
  if (r.status === 401) {
    const refreshed = await refreshLocketIdToken(env);
    if (refreshed) {
      ({ r, j } = await fetchLocketUser(refreshed, username, env));
    }
  }
  if (!r.ok || (j.result && j.result.status && j.result.status !== 200)) {
    return json({ error: "lookup_failed", status: r.status, detail: j }, corsHeaders, 502);
  }
  const u = (j.result && j.result.data) || j.data || j.result || j;
  if (!u || (!u.uid && !u.username)) {
    return json({ error: "user_not_found", detail: j }, corsHeaders, 404);
  }
  const fullName = [u.first_name, u.last_name].filter(Boolean).join(" ").trim();
  return json({
    ok: true,
    user: {
      uid: u.uid || "",
      username: u.username || username,
      name: fullName || u.username || username,
      avatar: u.profile_picture_url || "",
      badge: u.badge || null
    }
  }, corsHeaders);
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
    } catch (_) { }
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
  } catch (_) { }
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
  const rawLayout = String(form.get("layout") || "grid2x2");
  const layout = ["frame1x1", "grid1x2", "grid2x1", "grid2x2", "grid2x3"].includes(rawLayout) ? rawLayout : "grid2x2";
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
    gap: layout !== "frame1x1" ? gap : undefined,
    inset: layout === "frame1x1" ? inset : undefined,
    frame: frameUrl,
    name: name,
    category: layout === "grid2x3" ? "Photobooth 6 Ô 📸" : (layout === "grid1x2" || layout === "grid2x1") ? "Photobooth 2 Ô 📸" : layout === "grid2x2" ? "Photobooth 📸" : "Khung Viền 🖼️",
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

async function getMusicTracksList(env) {
  if (!env.CAPTURE) return [];
  try {
    const raw = await env.CAPTURE.get(MUSIC_TRACKS_KV_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

async function serveMusicAsset(env, path, corsHeaders) {
  if (!env.CAPTURE) return new Response("storage unavailable", { status: 500 });
  const id = path.slice("/assets/music/".length).replace(/[^a-z0-9_]/gi, "");
  if (!id) return new Response("not found", { status: 404, headers: corsHeaders });
  const res = await env.CAPTURE.getWithMetadata("music:" + id, { type: "arrayBuffer" });
  if (!res || !res.value) return new Response("not found", { status: 404, headers: corsHeaders });
  const ct = (res.metadata && res.metadata.contentType) || "audio/mpeg";
  return new Response(res.value, {
    status: 200,
    headers: {
      ...corsHeaders,
      "Content-Type": ct,
      "Cache-Control": "public, max-age=3600"
    }
  });
}

async function handleListMusicTracks(env, corsHeaders) {
  const tracks = await getMusicTracksList(env);
  return json({ ok: true, maxDuration: MAX_MUSIC_DURATION_SEC, tracks: tracks }, corsHeaders);
}

async function handleUploadMusicTrack(request, env, url, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  if (!env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }
  let form;
  try {
    form = await request.formData();
  } catch (_) {
    return json({ error: "invalid_multipart" }, corsHeaders, 400);
  }
  const file = form.get("audio");
  const title = String(form.get("title") || "").trim().slice(0, 80);
  const artist = String(form.get("artist") || "").trim().slice(0, 80);
  const theme = String(form.get("theme") || "dark").trim().toLowerCase();
  const duration = parseFloat(String(form.get("duration") || "0")) || 0;

  if (!file || typeof file.arrayBuffer !== "function") {
    return json({ error: "missing_audio" }, corsHeaders, 400);
  }
  if (file.size <= 0 || file.size > MAX_MUSIC_UPLOAD_BYTES) {
    return json({ error: "audio_too_large_max_15mb" }, corsHeaders, 400);
  }
  if (duration <= 0 || duration > MAX_MUSIC_DURATION_SEC) {
    return json({ error: "duration_exceeds_5m" }, corsHeaders, 400);
  }
  if (!title) {
    return json({ error: "missing_title" }, corsHeaders, 400);
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 28) || "track";
  const id = slug + "_" + Math.random().toString(36).slice(2, 8);
  const buf = await file.arrayBuffer();
  await env.CAPTURE.put("music:" + id, buf, {
    metadata: { contentType: file.type || "audio/mpeg" }
  });

  const tracks = await getMusicTracksList(env);
  const item = {
    id: id,
    title: title,
    artist: artist || "Unknown Artist",
    theme: ["dark", "light", "pink", "blue"].includes(theme) ? theme : "dark",
    duration: Math.round(duration * 10) / 10,
    audioUrl: url.origin + "/assets/music/" + id,
    createdAt: Date.now()
  };
  tracks.unshift(item);
  await env.CAPTURE.put(MUSIC_TRACKS_KV_KEY, JSON.stringify(tracks));
  return json({ ok: true, track: item }, corsHeaders);
}

async function handleDeleteMusicTrack(request, env, id, corsHeaders) {
  if (!isAdminAuthorized(request, env)) {
    return json({ error: "unauthorized" }, corsHeaders, 401);
  }
  if (!env.CAPTURE) {
    return json({ error: "storage_unavailable" }, corsHeaders, 502);
  }
  const cleanId = String(id || "").replace(/[^a-z0-9_]/gi, "");
  if (!cleanId) return json({ error: "invalid_id" }, corsHeaders, 400);

  const tracks = await getMusicTracksList(env);
  const next = tracks.filter((t) => t.id !== cleanId);
  if (next.length === tracks.length) {
    return json({ error: "not_found" }, corsHeaders, 404);
  }
  await env.CAPTURE.put(MUSIC_TRACKS_KV_KEY, JSON.stringify(next));
  await env.CAPTURE.delete("music:" + cleanId);
  return json({ ok: true, deleted: cleanId }, corsHeaders);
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
        sfSymbol: cfg.layout === "grid2x3" ? "rectangle.grid.2x2" : cfg.layout === "grid1x2" ? "rectangle.split.2x1" : cfg.layout === "grid2x1" ? "rectangle.split.1x2" : cfg.layout === "grid2x2" ? "square.grid.2x2" : "photo.artframe",
        symbol: cfg.layout === "grid2x3" ? "rectangle.grid.2x2" : cfg.layout === "grid1x2" ? "rectangle.split.2x1" : cfg.layout === "grid2x1" ? "rectangle.split.1x2" : cfg.layout === "grid2x2" ? "square.grid.2x2" : "photo.artframe",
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
    } catch (_) { }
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
  } catch (_) { }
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
  if (/(6cut|2x3)/.test(id)) {
    return { layout: "grid2x3", bg: "#ffffff", gap: 18, frame: null };
  }
  if (/(2cut_h|2x1)/.test(id)) {
    return { layout: "grid2x1", bg: "#ffffff", gap: 40, frame: null };
  }
  if (/(2cut|1x2)/.test(id)) {
    return { layout: "grid1x2", bg: "#ffffff", gap: 40, frame: null };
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
  try { raw = await request.text(); } catch (_) { }
  let body = null;
  try { body = JSON.parse(raw); } catch (_) { }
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

  const maxShots = cfg.layout === "grid2x3" ? 6 : cfg.layout === "grid2x2" ? 4 : (cfg.layout === "grid1x2" || cfg.layout === "grid2x1") ? 2 : 1;
  let cells = [imageUrl];
  if (maxShots > 1) {
    const skh = await sessionKeyFromAuth(auth);
    if (skh) {
      const safeFilter = String(filterId || "photobooth_4cut").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 48);
      const skey = "pbsess:" + skh + ":" + safeFilter;
      const prev = await env.CAPTURE.get(skey);
      let acc = [];
      if (prev) {
        try {
          const o = JSON.parse(prev);
          if (o && Array.isArray(o.cells) && (Date.now() - o.ts) < PB_SESSION_TTL_MS && o.cells.length < maxShots) {
            acc = o.cells;
          }
        } catch (_) { }
      }
      acc.push(imageUrl);
      cells = acc.slice(0, maxShots);
      if (cells.length >= maxShots) {
        try { await env.CAPTURE.delete(skey); } catch (_) { }
      } else {
        try { await env.CAPTURE.put(skey, JSON.stringify({ cells: cells, ts: Date.now() }), { expirationTtl: 300 }); } catch (_) { }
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
    try { await env.CAPTURE.put("img:" + id, "ERR:no_compose_url", { expirationTtl: 300 }); } catch (_) { }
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
      try { await env.CAPTURE.put("img:" + id, "ERR:compose_" + r.status, { expirationTtl: 300 }); } catch (_) { }
      return;
    }
    const buf = await r.arrayBuffer();
    await env.CAPTURE.put("img:" + id, arrayBufferToBase64(buf), { expirationTtl: 900 });
  } catch (_) {
    clearTimeout(to);
    try { await env.CAPTURE.put("img:" + id, "ERR:compose_exc", { expirationTtl: 300 }); } catch (_) { }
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
