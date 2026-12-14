/* CoalLauncher language: English by default, Português and Español picked in Settings.
   The pages are written in English; this file swaps the text on screen (and tooltips, placeholders,
   the tab title and confirm/prompt boxes) for the chosen language, also for text added later.
   Names of versions, servers, mods and packs are left as they are. Strings live in js/i18n-strings.js. */
(function () {
  var KEY = "coal.lang", LANGS = ["en", "pt", "es"];
  var lang = "en";
  try { lang = localStorage.getItem(KEY) || "en"; } catch (e) {}
  if (LANGS.indexOf(lang) < 0) lang = "en";
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  var I = window.I18N = {
    lang: lang, langs: LANGS,
    names: {en: "English", pt: "Português", es: "Español"},
    set: function (l) { try { localStorage.setItem(KEY, l); } catch (e) {} location.reload(); },
    t: function (s) { return s; }
  };
  if (lang === "en") return;

  var D = {}, RULES = [];
  var rows = window.I18N_STRINGS || [], col = lang === "pt" ? 1 : 2;
  for (var i = 0; i < rows.length; i++) if (rows[i][col]) D[rows[i][0]] = rows[i][col];
  var rr = (window.I18N_RULES || []);
  for (var j = 0; j < rr.length; j++) RULES.push([rr[j][0], rr[j][col]]);

  /* one string: exact match, then a pattern, then piece by piece (" · " and sentences) */
  function one(s) {
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    for (var k = 0; k < RULES.length; k++) {
      var m = s.match(RULES[k][0]);
      if (m) { var f = RULES[k][1]; return typeof f === "function" ? f.apply(null, m.slice(1).map(function (x) { if (x === undefined) return ""; var y = one(x); return y == null ? x : y; }).concat([m])) : f; }
    }
    return null;
  }
  function tr(s) {
    if (!s || !/[A-Za-z]/.test(s)) return s;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0], core = s.trim().replace(/\s+/g, " ");
    if (!core) return s;
    var r = one(core);
    if (r == null && core.indexOf(" · ") > 0) {
      var parts = core.split(" · "), any = false;
      parts = parts.map(function (p) { var x = one(p); if (x != null) { any = true; return x; } return p; });
      if (any) r = parts.join(" · ");
    }
    if (r == null && /[.!?] [A-Z]/.test(core)) {
      var sents = core.match(/[^.!?]+(?:[.!?]+|$)/g) || [core], hit = false;
      sents = sents.map(function (p) { var q = p.trim(), x = one(q); if (x != null) { hit = true; return x; } return q; });
      if (hit) r = sents.join(" ");
    }
    return r == null ? s : lead + r + tail;
  }
  I.t = tr;

  var ATTRS = ["placeholder", "aria-label", "data-tip", "title", "alt", "aria-description"];
  var SKIP = {SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1};
  var busy = false;
  function skip(el) { return !el || SKIP[el.nodeName] || (el.closest && el.closest("[translate=no],.notranslate,input,[contenteditable]")); }
  function doText(n) {
    if (skip(n.parentElement)) return;
    var v = n.nodeValue, t = tr(v);
    if (t !== v) n.nodeValue = t;
  }
  function doAttrs(el) {
    if (el.closest && el.closest("[translate=no],.notranslate")) return;
    for (var a = 0; a < ATTRS.length; a++) {
      var v = el.getAttribute && el.getAttribute(ATTRS[a]);
      if (v) { var t = tr(v); if (t !== v) el.setAttribute(ATTRS[a], t); }
    }
    if (el.nodeName === "INPUT" && (el.type === "button" || el.type === "submit") && el.value) { var tv = tr(el.value); if (tv !== el.value) el.value = tv; }
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
  }
  function title() { var t = tr(document.title); if (t !== document.title) document.title = t; }
  var mo = new MutationObserver(function (list) {
    if (busy) return; busy = true;
    try {
      for (var i = 0; i < list.length; i++) {
        var m = list[i];
        if (m.type === "childList") { for (var k = 0; k < m.addedNodes.length; k++) walk(m.addedNodes[k]); if (m.target.nodeName === "TITLE") title(); }
        else if (m.type === "characterData") { if (m.target.parentElement && m.target.parentElement.nodeName === "TITLE") title(); else doText(m.target); }
        else if (m.type === "attributes") doAttrs(m.target);
      }
    } finally { busy = false; }
  });
  mo.observe(document.documentElement, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  if (document.body) walk(document.body);
  title();
  document.addEventListener("DOMContentLoaded", function () { busy = true; walk(document.documentElement); title(); busy = false; });

  /* the browser's own boxes */
  var c = window.confirm, p = window.prompt, a = window.alert;
  window.confirm = function (m) { return c.call(window, tr(String(m))); };
  window.prompt = function (m, d) { return p.call(window, tr(String(m)), d); };
  window.alert = function (m) { return a.call(window, tr(String(m))); };
})();
