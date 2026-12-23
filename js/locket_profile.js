/**
 * =============================================================================
 *   🚀 LOCKET GOLD VIP - PROFILE BADGE & AI MOMENT UNLOCKER
 *   Locket Gold VIP
 *   Tính năng:
 *     1. Bật huy hiệu Locket Gold vĩnh viễn trên trang cá nhân
 *     2. Bẻ khóa toàn bộ ảnh AI / Moment có bộ lọc Gold
 *     3. Gỡ bỏ thông báo "Bắt phải mở khóa gold để được xem ảnh"
 *     4. Chuyển ảnh bị làm mờ (blurred) thành ảnh gốc HD sắc nét
 * =============================================================================
 */

const url = (typeof $request !== 'undefined' && $request && $request.url) ? $request.url : '';
const ACCESS_CHECK_URL = 'https://locket-photobooth.nguyenhominhquan2906.workers.dev/api/check-access';

function decodeJwtUidFromHeaders() {
  try {
    const h = (typeof $request !== 'undefined' && $request && $request.headers) ? $request.headers : {};
    const auth = h.Authorization || h.authorization || '';
    const m = /Bearer\s+([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\./.exec(auth);
    if (!m) return '';
    let b64 = m[2].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const raw = (typeof atob === 'function') ? atob(b64) : '';
    if (!raw) return '';
    const payload = JSON.parse(raw);
    return String(payload.user_id || payload.sub || '').trim();
  } catch (_) {
    return '';
  }
}

function extractIdentity(target, out, selfUid) {
  if (!target || typeof target !== 'object') return;
  if (typeof target.uid === 'string' && target.uid.length > 8) {
    if (!selfUid || target.uid === selfUid) {
      if (!out.uid) out.uid = target.uid;
      if (typeof target.username === 'string' && target.username.length >= 2) out.username = target.username;
    }
  } else if (!selfUid && !out.username && typeof target.username === 'string' && target.username.length >= 2) {
    out.username = target.username;
  }
  for (let k in target) {
    if (Object.prototype.hasOwnProperty.call(target, k) && typeof target[k] === 'object' && target[k] !== null) {
      extractIdentity(target[k], out, selfUid);
    }
  }
}

// 👑 Gán huy hiệu Locket Gold cho tài khoản
function injectBadge(target) {
  if (!target || typeof target !== 'object') return;
  if (
    'user' in target ||
    'profile' in target ||
    'data' in target ||
    'first_name' in target ||
    'last_name' in target ||
    'username' in target ||
    'account' in target ||
    'badges' in target ||
    'badge' in target ||
    'phone_number' in target ||
    'uid' in target ||
    'id' in target
  ) {
    target.badge = 'locket_gold';
    target.badge_tier = 'gold';
    target.is_gold = true;
    target.show_badge = true;
    target.has_gold = true;
    // Thêm các field plan/tier mà màn hình profile có thể đọc để vẽ huy hiệu
    target.is_gold_user = true;
    target.user_is_gold = true;
    target.is_premium = true;
    target.plan = 'gold';
    target.tier = 'gold';
    target.subscription_tier = 'gold';
    target.subscription_status = 'active';
    // Nếu app lưu huy hiệu dạng mảng badges → nhồi locket_gold vào
    if (Array.isArray(target.badges)) {
      if (!target.badges.includes('locket_gold')) target.badges.push('locket_gold');
    } else if ('badges' in target) {
      target.badges = ['locket_gold'];
    }
    // Cấp quyền dùng AI filter (app check mấy cờ này trên user object)
    target.can_use_filters = true;
    target.can_use_gold_features = true;
    target.can_generate_filtered_image = true;
    target.can_create_filtered_image = true;
    target.has_ai_access = true;
    target.filter_access = true;
    target.ai_filter_access = true;
    target.is_subscriber = true;
  }
  for (let key in target) {
    if (Object.prototype.hasOwnProperty.call(target, key) && typeof target[key] === 'object' && target[key] !== null) {
      injectBadge(target[key]);
    }
  }
}

// 🔓 Bẻ khóa ảnh AI, ảnh Moment bị khóa và gỡ bỏ hoàn toàn Paywall
function unlockMoments(target) {
  if (!target || typeof target !== 'object') return;

  // Nhận diện đối tượng là Moment / Ảnh hoặc có thuộc tính khóa
  if (
    'requires_gold' in target ||
    'requires_subscription' in target ||
    'is_locked' in target ||
    'locked' in target ||
    'is_gold_moment' in target ||
    'is_ai_moment' in target ||
    'show_paywall' in target ||
    'can_view' in target ||
    'blurred_url' in target ||
    'blur_url' in target ||
    'ai_filter' in target ||
    'ai_style' in target ||
    'filter_id' in target
  ) {
    target.requires_gold = false;
    target.requires_subscription = false;
    target.is_locked = false;
    target.locked = false;
    target.can_view = true;
    target.unlocked = true;
    target.show_paywall = false;
    target.is_gold_moment = false;
    target.is_blurred = false;
    target.allow_view = true;
    target.ai_locked = false;

    // Trỏ thẳng ảnh mờ sang ảnh gốc HD
    const clearUrl = target.original_url || target.image_url || target.full_url || target.hd_url || target.photo_url || target.media_url;
    if (clearUrl) {
      if ('blurred_url' in target) target.blurred_url = clearUrl;
      if ('blur_url' in target) target.blur_url = clearUrl;
      if ('preview_url' in target && typeof target.preview_url === 'string' && target.preview_url.includes('blur')) {
        target.preview_url = clearUrl;
      }
      if ('thumbnail_url' in target && typeof target.thumbnail_url === 'string' && target.thumbnail_url.includes('blur')) {
        target.thumbnail_url = clearUrl;
      }
    }
  }

  // Đệ quy sâu vào tất cả object và mảng con (ví dụ: data.moments, history, feed)
  for (let key in target) {
    if (Object.prototype.hasOwnProperty.call(target, key) && typeof target[key] === 'object' && target[key] !== null) {
      unlockMoments(target[key]);
    }
  }
}

function runProfileLogic() {
  if (url.includes('changeProfileInfo')) {
    $done({
      response: {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
          data: {
            badge: 'locket_gold',
            badge_tier: 'gold',
            is_gold: true,
            has_gold: true,
            success: true
          },
          result: {
            badge: 'locket_gold',
            badge_tier: 'gold',
            is_gold: true,
            has_gold: true,
            success: true
          }
        })
      }
    });
  } else if (url.includes('generateFilteredImage')) {
    let aiBody = (typeof $response !== 'undefined' && $response && $response.body) ? $response.body : '{}';
    try {
      let obj = JSON.parse(aiBody);
      delete obj.error;
      delete obj.errors;
      if (obj.result) {
        delete obj.result.error;
        delete obj.result.errors;
        obj.result.is_locked = false;
        obj.result.requires_gold = false;
        obj.result.unlocked = true;
        obj.result.is_gold = true;
        obj.result.status = 200;
      } else {
        obj.result = { status: 200, is_gold: true, is_locked: false, requires_gold: false, unlocked: true };
      }
      let fallbackUrl = '';
      if (typeof $request !== 'undefined' && $request && $request.body) {
        let m = $request.body.match(/https?:\/\/[^"'\s\\]+\.(jpg|jpeg|png|webp)[^"'\s\\]*/i) ||
                $request.body.match(/https?:\/\/firebasestorage\.googleapis\.com\/[^"'\s\\]+/i) ||
                $request.body.match(/https?:\/\/[^"'\s\\]*locket[^"'\s\\]*/i);
        if (m) fallbackUrl = m[0].replace(/\\u0026/g, '&').replace(/\\/g, '');
      }
      let hasUrl = obj.result.outputUrl || obj.result.output_url || obj.result.url || obj.result.imageUrl || obj.result.image_url;
      if (!hasUrl && fallbackUrl) {
        obj.result.outputUrl = fallbackUrl;
        obj.result.output_url = fallbackUrl;
        obj.result.url = fallbackUrl;
        obj.result.imageUrl = fallbackUrl;
        obj.result.image_url = fallbackUrl;
      }
      aiBody = JSON.stringify(obj);
    } catch (e) {}
    $done({
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' },
      body: aiBody
    });
  } else {
    let body = (typeof $response !== 'undefined' && $response && $response.body) ? $response.body : null;
    if (body) {
      try {
        let obj = JSON.parse(body);
        injectBadge(obj);
        unlockMoments(obj);
        obj.badge = 'locket_gold';
        obj.badge_tier = 'gold';
        obj.is_gold = true;
        obj.has_gold = true;
        obj.is_subscriber = true;
        obj.show_badge = true;
        body = JSON.stringify(obj);
      } catch (e) {}
    }
    $done({ body: body });
  }
}

const __isPureReqCapture = (typeof $response === 'undefined') && !url.includes('changeProfileInfo');

function decodeJwtUidFromToken(auth) {
  try {
    const m = /Bearer\s+([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)\./.exec(auth || '');
    if (!m) return '';
    let b64 = m[2].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const raw = (typeof atob === 'function') ? atob(b64) : '';
    if (!raw) return '';
    const payload = JSON.parse(raw);
    return String(payload.user_id || payload.sub || '').trim();
  } catch (_) {
    return '';
  }
}

if (__isPureReqCapture) {
  try {
    const h = (typeof $request !== 'undefined' && $request && $request.headers) ? $request.headers : {};
    const auth = h.Authorization || h.authorization || '';
    const appCheck = h['X-Firebase-AppCheck'] || h['x-firebase-appcheck'] || '';
    const jwtUid = decodeJwtUidFromToken(auth);
    if (typeof $persistentStore !== 'undefined' && $persistentStore.write) {
      if (auth) $persistentStore.write(auth, 'lkg_auth');
      if (appCheck) $persistentStore.write(appCheck, 'lkg_appcheck');
      if (jwtUid && jwtUid.indexOf('$RCAnonymousID:') !== 0) {
        const prev = ($persistentStore.read && $persistentStore.read('lkg_uid')) || '';
        if (prev !== jwtUid) {
          $persistentStore.write(jwtUid, 'lkg_uid');
          $persistentStore.write('', 'lkg_username');
        }
      }
    }
  } catch (_) {}
  $done({});
} else {
  let ident = { uid: '', username: '' };
  const __h = (typeof $request !== 'undefined' && $request && $request.headers) ? $request.headers : {};
  let __authHdr = __h.Authorization || __h.authorization || '';
  let __appCheckHdr = __h['X-Firebase-AppCheck'] || __h['x-firebase-appcheck'] || '';
  if (!__authHdr) {
    try { if (typeof $persistentStore !== 'undefined' && $persistentStore.read) __authHdr = $persistentStore.read('lkg_auth') || ''; } catch (_) {}
  }
  if (!__appCheckHdr) {
    try { if (typeof $persistentStore !== 'undefined' && $persistentStore.read) __appCheckHdr = $persistentStore.read('lkg_appcheck') || ''; } catch (_) {}
  }
  const __selfUid = decodeJwtUidFromToken(__authHdr) || decodeJwtUidFromHeaders();
  if (__selfUid) ident.uid = __selfUid;
  try {
    if (typeof $persistentStore !== 'undefined' && $persistentStore.read) {
      let savedUid = $persistentStore.read('lkg_uid') || '';
      if (savedUid === 'identify' || savedUid === 'aliases' || savedUid.indexOf('$RCAnonymousID:') === 0) {
        savedUid = '';
        if ($persistentStore.write) $persistentStore.write('', 'lkg_uid');
      }
      if (!ident.uid) ident.uid = savedUid;
      if (!__selfUid || !savedUid || savedUid === __selfUid) {
        ident.username = $persistentStore.read('lkg_username') || '';
      }
    }
    if (typeof $response !== 'undefined' && $response && $response.body) {
      let parsed = JSON.parse($response.body);
      extractIdentity(parsed, ident, __selfUid);
      if (typeof $persistentStore !== 'undefined' && $persistentStore.write) {
        if (ident.uid && ident.uid !== 'identify' && ident.uid !== 'aliases' && ident.uid.indexOf('$RCAnonymousID:') !== 0) $persistentStore.write(ident.uid, 'lkg_uid');
        if (ident.username) $persistentStore.write(ident.username, 'lkg_username');
      }
    }
  } catch (_) {}

  function checkAccessAndRun() {
    if (!ident.uid && !ident.username) {
      try {
        if (typeof $persistentStore !== 'undefined' && $persistentStore.read && $persistentStore.read('lkg_gold_allowed') === '1') {
          return runProfileLogic();
        }
      } catch (_) {}
      return $done({});
    }
    try {
      if (typeof $persistentStore !== 'undefined' && $persistentStore.read) {
        const ts = parseInt($persistentStore.read('lkg_access_ts') || '0', 10);
        if (ts && (Date.now() - ts) < 10000 && ident.uid && ident.username) {
          const cachedAllowed = $persistentStore.read('lkg_gold_allowed') === '1';
          if (cachedAllowed) return runProfileLogic();
          return $done({});
        }
      }
    } catch (_) {}

    if (typeof $httpClient === 'undefined' || !$httpClient.get) {
      return $done({});
    }
    const q = ACCESS_CHECK_URL + '?uid=' + encodeURIComponent(ident.uid) + '&username=' + encodeURIComponent(ident.username);
    const reqHeaders = {};
    if (__authHdr) reqHeaders['X-Locket-Token'] = __authHdr;
    if (__appCheckHdr) reqHeaders['X-Locket-AppCheck'] = __appCheckHdr;
    $httpClient.get({ url: q, headers: reqHeaders, timeout: 5 }, function (err, resp, data) {
      let allowed = false;
      if (err || !data) {
        try { allowed = typeof $persistentStore !== 'undefined' && $persistentStore.read && $persistentStore.read('lkg_gold_allowed') === '1'; } catch (_) {}
      } else {
        try {
          allowed = !!JSON.parse(data).allowed;
          if (typeof $persistentStore !== 'undefined' && $persistentStore.write) {
            $persistentStore.write(allowed ? '1' : '0', 'lkg_gold_allowed');
            $persistentStore.write(String(Date.now()), 'lkg_access_ts');
          }
        } catch (_) {}
      }
      if (allowed) runProfileLogic();
      else $done({});
    });
  }

  if (!ident.username && ident.uid && typeof $httpClient !== 'undefined' && $httpClient.post) {
    let lHeaders = { 'Content-Type': 'application/json' };
    if (__authHdr) lHeaders['Authorization'] = __authHdr;
    if (__appCheckHdr) lHeaders['X-Firebase-AppCheck'] = __appCheckHdr;
    lHeaders['X-Ios-Bundle-Identifier'] = 'com.locket.Locket';
    $httpClient.post({
      url: 'https://api.locketcamera.com/fetchUserV2',
      headers: lHeaders,
      body: JSON.stringify({ data: { user_uid: ident.uid } }),
      timeout: 4
    }, function (err, resp, body) {
      if (!err && body) {
        try {
          const parsed = JSON.parse(body);
          extractIdentity(parsed, ident, ident.uid);
          if (ident.username && typeof $persistentStore !== 'undefined' && $persistentStore.write) {
            $persistentStore.write(ident.username, 'lkg_username');
          }
        } catch (_) {}
      }
      checkAccessAndRun();
    });
  } else {
    checkAccessAndRun();
  }
}
