// Página Downloads: cada jogo do Blocário é um arquivo .html só, que funciona sem internet.
// A lista vem de games/jogos.js e games/lista.js; o botão baixa o próprio arquivo do jogo.
(function () {
  const jogos = window.BLOCARIO_JOGOS || [];
  const T = window.BlocarioIdioma ? window.BlocarioIdioma.t : (x) => x;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const RAIZ = document.documentElement.dataset.raiz || "../";
  const url = (j) => RAIZ + j.pasta.replace(/\/?$/, "/") + (j.arquivo || "index.html");
  const arquivoBaixado = (j) => (j.titulo || j.nome).replace(/[\\/:*?"<>|]+/g, " ").trim() + ".html";
  const mb = (j) => ((j.descricao || "").match(/\((\d+) MB\)\s*$/) || [])[1] || (j.id === "26-4" ? "78" : j.id === "26-3" ? "76" : "");
  const semTamanho = (d) => String(d || "").replace(/\s*\(\d+ MB\)\s*$/, "");

  // os mais procurados primeiro
  const DESTAQUES = [
    ["26-4", "A versão mais nova e mais completa, com blocos, mobs e biomas recentes."],
    ["l-eaglercraft-1-8-8", "A versão mais usada nos servidores e no PvP."],
    ["l-eaglercraft-1-12-2-wasm-gc", "A 1.12.2, rápida nos navegadores recentes."],
    ["l-eaglercraft-1-5-2", "A versão clássica do Eaglercraft, leve e estável."]
  ];

  function botao(j, classe) {
    return `<a class="btn ${classe}" href="${esc(url(j))}" download="${esc(arquivoBaixado(j))}">
      <svg class="i"><use href="#i-download"/></svg> <span>Baixar</span>${mb(j) ? ` <small>${mb(j)} MB</small>` : ""}</a>`;
  }

  $("#destaques").innerHTML = DESTAQUES.map(([id, texto]) => {
    const j = jogos.find((x) => x.id === id);
    if (!j) return "";
    return `<li class="baixar-card">
      <span class="baixar-icone"><svg class="i"><use href="#i-file"/></svg></span>
      <b translate="no">${esc(j.titulo || j.nome)}</b>
      <p>${esc(texto)}</p>
      ${botao(j, "btn-verde")}
    </li>`;
  }).join("");

  const ordem = jogos.slice().sort((a, b) => (a.titulo || a.nome).localeCompare(b.titulo || b.nome, "pt", { numeric: true }));
  function desenhar() {
    const t = $("#busca").value.trim().toLowerCase();
    const itens = ordem.filter((j) => !t || ((j.titulo || j.nome) + " " + (j.selo || "")).toLowerCase().includes(t));
    $("#lista").innerHTML = itens.map((j) => `
      <li class="baixar-item">
        <span class="baixar-texto"><b translate="no">${esc(j.titulo || j.nome)}</b>${j.selo ? ` <span class="selo">${esc(j.selo)}</span>` : ""}
          <small>${esc(T(semTamanho(j.descricao)))}</small></span>
        ${botao(j, "btn-escuro")}
      </li>`).join("");
    $("#vazio").hidden = itens.length > 0;
  }
  $("#busca").addEventListener("input", desenhar);
  desenhar();
})();
