/* =====================================================================
   Wati Pricing Hub - usage tracker client (tracker.js)

   Sends events to the "Pricing Hub Usage Tracker" Apps Script (Code.gs v2.3).
   The URL and token live in config/hub.json. Each browser gets one random ID,
   kept in a cookie (wph_vid, 400 days) and in local storage; a session ends
   after 30 minutes without activity. Volumes, prices and anything a customer
   typed are never sent: only which view, price list and control was used.

   Body (text/plain JSON, one POST per batch, sendBeacon when the tab hides):
     { token, visitorId, sessionId, name, device, build, country,
       events: [{ id, t, type, view, group, list, detail, target, value, lang, ccy, extra }] }
   ===================================================================== */
(function (root) {
  "use strict";
  var cfg = { endpoint: "", token: "", build: "" };
  var queue = [], timer = null, ctx = function () { return {}; };
  var LOG = root.__hubLog = [];               // last events, for checking in the console

  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
    catch (e) { return null; }
  }
  function rid(n) {
    var a = "abcdefghijklmnopqrstuvwxyz0123456789", s = "", r = null;
    try { r = crypto.getRandomValues(new Uint8Array(n)); } catch (e) {}
    for (var i = 0; i < n; i++) s += a[(r ? r[i] : Math.floor(Math.random() * 256)) % 36];
    return s;
  }
  function getCookie(k) { var m = document.cookie.match(new RegExp("(?:^|; )" + k + "=([^;]*)")); return m ? decodeURIComponent(m[1]) : null; }
  function setCookie(k, v) {
    try { document.cookie = k + "=" + encodeURIComponent(v) + "; max-age=34560000; path=/; SameSite=Lax" + (location.protocol === "https:" ? "; Secure" : ""); } catch (e) {}
  }

  /* A browser that used the old calculators or the old plan comparison on this
     site keeps the ID those pages gave it, so the history merged into the
     tracker on 23 Dec 2026 links up with what the same person does in the hub.
     The calculator ID comes first because it carries the most history. */
  var VID_OK = /^[a-z0-9]{8,64}$/;
  var VID = getCookie("wph_vid") || ls("wph-vid");
  if (!VID || !VID_OK.test(VID)) {
    var old = [ls("wati-calc-visitor"), getCookie("wfm_vid"), ls("wfm-vid")].filter(function (v) { return v && VID_OK.test(v); })[0];
    VID = old || "v" + rid(23);
  }
  setCookie("wph_vid", VID); ls("wph-vid", VID);

  /* Name: a personal link (?u=Shreya) sets it, as on the old comparison page;
     otherwise the name given on the old page carries over. */
  (function () {
    var u = null;
    try { u = new URLSearchParams(location.search).get("u"); } catch (e) {}
    if (u && u.trim()) ls("wph-name", u.trim().slice(0, 60));
    else if (!ls("wph-name") && ls("wfm-name")) ls("wph-name", String(ls("wfm-name")).slice(0, 60));
  })();

  var SID = null;
  function touch() {
    var now = Date.now(), last = Number(ls("wph-last")) || 0;
    SID = ls("wph-sid");
    if (!SID || now - last > 30 * 60 * 1000) { SID = "s" + rid(15); ls("wph-sid", SID); }
    ls("wph-last", String(now));
  }
  touch();

  function device() {
    var ua = navigator.userAgent || "", w = Math.min(screen.width || 0, window.innerWidth || 0);
    if (/iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return "tablet";
    if (/Mobi|iPhone|Android/i.test(ua) || (w && w < 600)) return "mobile";
    return "desktop";
  }
  var DEVICE = device();

  function enabled() { return /^https:\/\//.test(cfg.endpoint) && cfg.token; }

  function payload(batch) {
    return JSON.stringify({
      token: cfg.token, visitorId: VID, sessionId: SID, name: ls("wph-name") || "",
      device: DEVICE, build: cfg.build, country: ls("wph-country") || "", events: batch
    });
  }
  function flush(beacon) {
    clearTimeout(timer); timer = null;
    while (queue.length) {
      var body = payload(queue.splice(0, 50));
      if (!enabled()) continue;
      var sent = false;
      if (beacon && navigator.sendBeacon) {
        try { sent = navigator.sendBeacon(cfg.endpoint, new Blob([body], { type: "text/plain;charset=utf-8" })); } catch (e) {}
      }
      if (!sent) {
        try { fetch(cfg.endpoint, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body }); } catch (e) {}
      }
    }
  }

  /* track(type, fields): fields may hold detail, target, value, extra and any
     override of view, group, list, lang or ccy. Returns the event id. */
  function track(type, f) {
    f = f || {};
    touch();
    var c = ctx() || {};
    var ev = {
      id: "e" + rid(15), t: new Date().toISOString(), type: String(type),
      view: f.view !== undefined ? f.view : (c.view || ""),
      group: f.group !== undefined ? f.group : (c.group || ""),
      list: f.list !== undefined ? f.list : (c.list || ""),
      detail: f.detail === undefined || f.detail === null ? "" : String(f.detail).slice(0, 500),
      target: f.target === undefined || f.target === null ? "" : String(f.target).slice(0, 200),
      value: typeof f.value === "number" && isFinite(f.value) ? f.value : "",
      lang: f.lang !== undefined ? f.lang : (c.lang || ""),
      ccy: f.ccy !== undefined ? f.ccy : (c.ccy || ""),
      extra: f.extra && typeof f.extra === "object" ? f.extra : {}
    };
    LOG.push(ev); if (LOG.length > 300) LOG.shift();
    queue.push(ev);
    if (queue.length >= 20) flush(false);
    else if (!timer) timer = setTimeout(function () { flush(false); }, 4000);
    return ev.id;
  }

  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flush(true); });
  window.addEventListener("pagehide", function () { flush(true); });

  root.HubTracker = {
    init: function (o) { cfg.endpoint = o.endpoint || ""; cfg.token = o.token || ""; cfg.build = o.build || ""; },
    context: function (fn) { ctx = fn; },
    track: track,
    flush: flush,
    enabled: enabled,
    visitor: function () { return VID; },
    name: function (v) { if (v === undefined) return ls("wph-name") || ""; ls("wph-name", v ? String(v).slice(0, 60) : null); },
    country: function (v) { if (v === undefined) return ls("wph-country") || ""; ls("wph-country", v || null); }
  };
})(window);
