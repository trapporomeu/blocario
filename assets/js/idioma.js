// Idioma do site (Português, English, Español).
// O site é escrito em português. Em outro idioma, este arquivo troca os textos da página
// usando o dicionário de assets/js/traducoes.js: os que já estão no HTML e também os que os
// scripts escrevem depois (ele vigia a página com um MutationObserver).
// Para não traduzir um trecho (nome de jogador, de servidor...), use translate="no" nele.
// Uso nos scripts:  BlocarioIdioma.t("texto em português")  (para alert/confirm/prompt)
(function () {
  const IDIOMAS = { pt: "Português", en: "English", es: "Español" };
  const LOCALES = { pt: "pt-BR", en: "en-US", es: "es-ES" };
  const CHAVE = "blocario.idioma";

  function detectar() {
    try { const s = localStorage.getItem(CHAVE); if (IDIOMAS[s]) return s; } catch (e) {}
    for (const l of navigator.languages || [navigator.language || "pt"]) {
      const c = String(l).slice(0, 2).toLowerCase();
      if (IDIOMAS[c]) return c;
    }
    return "en";
  }
  const idioma = detectar();
  document.documentElement.lang = LOCALES[idioma];

  const api = {
    idiomas: IDIOMAS,
    atual: idioma,
    locale: LOCALES[idioma],
    t: (s) => s,
    definir(novo) {
      if (!IDIOMAS[novo] || novo === idioma) return;
      try { localStorage.setItem(CHAVE, novo); } catch (e) {}
      location.reload();
    }
  };
  window.BlocarioIdioma = api;
  if (idioma === "pt") return;

  // ---------- dicionário ----------
  const D = window.BLOCARIO_TRADUCOES || {};
  const col = idioma === "en" ? 0 : 1;
  const norm = (s) => String(s).replace(/\s+/g, " ").trim();
  const normHtml = (s) => norm(s).replace(/>\s+/g, ">").replace(/\s+</g, "<");
  const textos = new Map(), htmls = new Map();
  for (const [pt, tr] of Object.entries(D.textos || {})) if (tr[col]) textos.set(norm(pt), tr[col]);
  for (const [pt, tr] of Object.entries(D.htmls || {})) if (tr[col]) htmls.set(normHtml(pt), tr[col]);
  const regras = (D.regras || []).map(([re, tr]) => [re, tr[col]]).filter((r) => r[1] != null);
  const frases = (D.frases || []).map(([pt, tr]) => [pt, tr[col]]).filter((r) => r[1] != null);

  function traduzir(s) {
    const k = norm(s);
    if (!k) return null;
    if (textos.has(k)) return textos.get(k);
    for (const [re, tr] of regras) {
      const m = k.match(re);
      if (m) return typeof tr === "function" ? tr(m, (x) => traduzir(x) ?? x) : k.replace(re, tr);
    }
    let out = k;
    for (const [pt, tr] of frases) out = typeof pt === "string" ? out.split(pt).join(tr) : out.replace(pt, tr);
    return out !== k ? out : null;
  }
  api.t = (s) => traduzir(s) ?? s;

  // ---------- trocar na página ----------
  const PULAR = new Set(["SCRIPT", "STYLE", "CODE", "svg"]);
  const ATRIBUTOS = ["placeholder", "aria-label", "title", "alt"];
  const TAGS_HTML = "p, li, dd, small, label, h1, h2, h3, span, summary";
  const feitos = new WeakMap();   // nó de texto -> valor que nós escrevemos

  function bloqueado(el) {
    for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
      if (PULAR.has(e.nodeName) || e.getAttribute("translate") === "no") return true;
    }
    return false;
  }
  function texto(no) {
    const v = no.nodeValue;
    if (feitos.get(no) === v || !/[A-Za-zÀ-ú]/.test(v) || bloqueado(no.parentElement)) return;
    const tr = traduzir(v);
    if (tr == null) return;
    const novo = v.match(/^\s*/)[0] + tr + v.match(/\s*$/)[0];
    feitos.set(no, novo);
    no.nodeValue = novo;
  }
  function atributos(el) {
    if (bloqueado(el)) return;
    for (const a of ATRIBUTOS) {
      const v = el.getAttribute(a);
      if (!v || el["__t_" + a] === v) continue;
      const tr = traduzir(v);
      if (tr != null) { el["__t_" + a] = tr; el.setAttribute(a, tr); }
    }
  }
  function elemento(raiz) {
    // 1) parágrafos com links/negrito: o bloco inteiro de uma vez
    const lista = raiz.matches && raiz.matches(TAGS_HTML) ? [raiz, ...raiz.querySelectorAll(TAGS_HTML)] : raiz.querySelectorAll ? raiz.querySelectorAll(TAGS_HTML) : [];
    for (const el of lista) {
      if (!el.firstElementChild || bloqueado(el)) continue;
      const tr = htmls.get(normHtml(el.innerHTML));
      if (tr) el.innerHTML = tr;
    }
    // 2) atributos
    if (raiz.nodeType === 1) { atributos(raiz); raiz.querySelectorAll("[placeholder],[aria-label],[title],[alt]").forEach(atributos); }
    // 3) textos soltos
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) texto(n);
  }
  function titulo() {
    const t = document.title, i = t.lastIndexOf(" · ");
    const parte = i > 0 ? t.slice(0, i) : t;
    const tr = traduzir(parte);
    if (tr) document.title = i > 0 ? tr + t.slice(i) : tr;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) { const d = traduzir(meta.content); if (d) meta.content = d; }
  }

  const vigia = new MutationObserver((mudancas) => {
    for (const m of mudancas) {
      if (m.type === "characterData") texto(m.target);
      else if (m.type === "attributes") atributos(m.target);
      else for (const n of m.addedNodes) {
        if (n.nodeType === 3) texto(n);
        else if (n.nodeType === 1) elemento(n);
      }
    }
  });
  vigia.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS });
  const inicio = () => { titulo(); elemento(document.body); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicio); else inicio();
})();
