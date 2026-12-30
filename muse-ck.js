// Muse(Meta) Cookie 抓取脚本 (Surge) v1
// 用途：抓自己账号在 muse.ai / meta.com 请求头里的完整 Cookie，用于粘贴到「叠号」导入登录。
// 精准域名：muse.ai 及其子域、meta.com 及其子域（同时导出两域才能自动识别邮箱）。
// 安全边界：只读，不改写请求、不联网、不外发、不做签到；仅存 $persistentStore。
// 日志格式：[Muse] ck:完整值 @域名 / [Meta] ck:完整值 @域名；无 cookie 时显示最近一次获取。
// 通知节流：内容没变不通知；内容变了但距上次通知不足 60 秒也不通知。

var NOTIF_KEY = 'muse_ck_notif_log';
var THROTTLE_MS = 60 * 1000;
var STORE_MUSE = 'MUSE_COOKIE';
var STORE_MUSE_HOST = 'MUSE_COOKIE_HOST';
var STORE_META = 'META_COOKIE';
var STORE_META_HOST = 'META_COOKIE_HOST';

function notifyThrottled(key, content, label) {
  var log = {};
  var raw = $persistentStore.read(NOTIF_KEY);
  if (raw) { try { log = JSON.parse(raw); } catch (e) { log = {}; } }
  var prev = log[key];
  var now = Date.now();
  if (prev && prev.value === content) return;
  if (prev && (now - prev.ts) < THROTTLE_MS) return;
  $notification.post(label + ' 已获取', '', '已保存，去 Surge 日志复制完整值');
  log[key] = { value: content, ts: now };
  $persistentStore.write(JSON.stringify(log), NOTIF_KEY);
}

function hostOf(url) {
  var m = /^https?:\/\/([^/?#]+)/.exec(url || '');
  return m ? m[1].toLowerCase() : '';
}

function domainOf(host) {
  if (/\.muse\.ai$/.test(host) || host === 'muse.ai') return 'muse';
  if (/\.meta\.com$/.test(host) || host === 'meta.com') return 'meta';
  return '';
}

function getCookie(headers) {
  var keys = Object.keys(headers || {});
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].toLowerCase() === 'cookie') {
      var v = headers[keys[i]];
      if (typeof v === 'string') return v.trim();
    }
  }
  return '';
}

function main() {
  var url = ($request && $request.url) || '';
  var headers = ($request && $request.headers) || {};
  var host = hostOf(url);
  var domain = domainOf(host);
  if (!domain) { $done({}); return; }

  var storeKey = domain === 'muse' ? STORE_MUSE : STORE_META;
  var hostKey = domain === 'muse' ? STORE_MUSE_HOST : STORE_META_HOST;
  var label = domain === 'muse' ? 'Muse' : 'Meta';
  var ck = getCookie(headers);
  var last = $persistentStore.read(storeKey) || '';
  var lastHost = $persistentStore.read(hostKey) || '';

  if (ck) {
    if (ck !== last) {
      $persistentStore.write(ck, storeKey);
      $persistentStore.write(host, hostKey);
    }
    notifyThrottled(storeKey, ck, label + ' Cookie');
    console.log('[' + label + '] ck: ' + ck + '  @' + host);
  } else if (last) {
    console.log('[' + label + '] ck（最近一次获取）: ' + last + (lastHost ? '  @' + lastHost : ''));
  } else {
    console.log('[' + label + '] ck（最近一次获取）: 暂无记录');
  }

  $done({});
}

main();
