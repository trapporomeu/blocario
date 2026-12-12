// Topo das páginas simples (Início e Skins): menu do celular e tema claro/escuro/sistema.
(function () {
  const $ = (s) => document.querySelector(s);
  const botaoMenu = $("#abrir-menu"), menuCel = $("#menu-celular");
  if (botaoMenu && menuCel) {
    const abrirMenu = (abrir) => {
      menuCel.hidden = !abrir;
      botaoMenu.setAttribute("aria-expanded", String(abrir));
      botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    };
    botaoMenu.addEventListener("click", () => abrirMenu(menuCel.hidden));
    document.addEventListener("click", (e) => { if (!menuCel.hidden && !e.target.closest(".topo")) abrirMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menuCel.hidden) { abrirMenu(false); botaoMenu.focus(); } });
    matchMedia("(min-width: 640px)").addEventListener("change", (e) => { if (e.matches) abrirMenu(false); });
  }

  const raiz = document.documentElement;
  const sistemaClaro = matchMedia("(prefers-color-scheme: light)");
  function aplicarTema(t) {
    raiz.dataset.temaEscolhido = t;
    raiz.dataset.tema = t === "sistema" ? (sistemaClaro.matches ? "claro" : "escuro") : t;
    try { localStorage.setItem("blocario.tema", t); } catch (e) {}
    document.querySelectorAll(".segmento button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.tema === t)));
  }
  aplicarTema(raiz.dataset.temaEscolhido || "escuro");
  sistemaClaro.addEventListener("change", () => { if (raiz.dataset.temaEscolhido === "sistema") aplicarTema("sistema"); });
  const botaoTema = $("#tema");
  if (botaoTema) botaoTema.addEventListener("click", () => aplicarTema(raiz.dataset.tema === "claro" ? "escuro" : "claro"));
  document.querySelectorAll(".segmento button").forEach((b) => b.addEventListener("click", () => aplicarTema(b.dataset.tema)));
})();
