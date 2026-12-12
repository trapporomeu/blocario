(function () {
  const RAIZ = "../";                       // /play/ está um nível abaixo da raiz
  const jogos = (window.BLOCARIO_JOGOS || []).slice();
  const $ = (s) => document.querySelector(s);

  // ---------- armazenamento ----------
  const guardar = (k, v) => { try { localStorage.setItem("blocario." + k, JSON.stringify(v)); } catch (e) {} };
  const ler = (k, padrao) => { try { const v = localStorage.getItem("blocario." + k); return v == null ? padrao : JSON.parse(v); } catch (e) { return padrao; } };

  const jogados = ler("jogados", {});
  let stats = {};                         // partidas dos últimos 30 dias (do banco), se houver API
  let modo = ler("modo", "pagina");
  let selecionado = ler("selecionado", null);
  if (!jogos.some((j) => j.id === selecionado)) selecionado = jogos[0] && jogos[0].id;

  // com painel lateral só em tela larga; no resto, tocar na linha já abre o jogo
  const largo = matchMedia("(min-width: 1024px)");

  // ---------- capas ----------
  // Usa a imagem de "capa" (e "capaLarga" no painel) quando o arquivo existe;
  // se não existir, cai na pixel art gerada pelo bioma.
  const geradas = {};
  function capaGerada(j) {
    if (!geradas[j.id]) {
      const c = document.createElement("canvas");
      window.BlocarioCapas.desenhar(c, j);
      geradas[j.id] = c.toDataURL("image/png");
    }
    return geradas[j.id];
  }
  const carregadas = {};
  function carregar(src) {
    if (!carregadas[src]) carregadas[src] = new Promise((ok) => {
      const im = new Image();
      im.onload = () => ok(src);
      im.onerror = () => ok(null);
      im.src = src;
    });
    return carregadas[src];
  }
  // aplica a melhor capa disponível num <img>; devolve true se usou imagem real
  async function aplicarCapa(img, j, larga) {
    img.dataset.para = j.id;
    const opcoes = [larga && j.capaLarga, j.capa].filter(Boolean).map((c) => RAIZ + c);
    for (const src of opcoes) {
      const ok = await carregar(src);
      if (img.dataset.para !== j.id) return false;   // outra capa foi pedida depois
      if (ok) { img.src = ok; img.classList.remove("pixel"); return true; }
    }
    if (img.dataset.para !== j.id) return false;
    img.src = capaGerada(j);
    img.classList.add("pixel");
    return false;
  }

  const urlDoJogo = (j) => (/^https?:/.test(j.pasta) ? "" : RAIZ) + j.pasta.replace(/\/?$/, "/") + (j.arquivo || "index.html");

  // ---------- lista ----------
  const grade = $("#grade");
  function ordenar(lista, como) {
    const l = lista.slice();
    if (como === "nome") l.sort((a, b) => a.nome.localeCompare(b.nome, "pt", { numeric: true }));
    else if (como === "recente") l.sort((a, b) => (b.adicionado || "").localeCompare(a.adicionado || ""));
    else if (como === "jogados") l.sort((a, b) => (jogados[b.id] || 0) - (jogados[a.id] || 0) || (b.popularidade || 0) - (a.popularidade || 0));
    else {
      const pontos = (j) => (j.popularidade || 0) + (jogados[j.id] || 0) + ((stats[j.id] && stats[j.id].partidas) || 0);
      l.sort((a, b) => pontos(b) - pontos(a));
    }
    return l;
  }

  function render() {
    const termo = $("#busca").value.trim().toLowerCase();
    const tipo = $("#tipo").value;
    const lista = ordenar(jogos, $("#ordem").value).filter((j) => (!tipo || (j.tipo || j.selo) === tipo) &&
      (!termo || [j.nome, j.titulo, j.descricao, j.selo].join(" ").toLowerCase().includes(termo)));

    grade.innerHTML = "";
    for (const j of lista) {
      const li = document.createElement("li");
      li.className = "card";
      if (j.id === selecionado) li.setAttribute("aria-current", "true");
      li.dataset.id = j.id;
      li.innerHTML = `
        <button type="button" class="card-capa" aria-label="${esc(j.titulo)}">
          <img alt="">
        </button>
        <button type="button" class="card-texto" tabindex="-1">
          <span class="card-nome">${esc(j.titulo || j.nome)}${j.selo ? ` <small class="card-selo">${esc(j.selo)}</small>` : ""}${stats[j.id] && stats[j.id].agora ? ` <small class="card-agora">${stats[j.id].agora} jogando</small>` : ""}</span>
          ${j.descricao ? `<span class="card-desc">${esc(j.descricao)}</span>` : ""}
        </button>
        <button type="button" class="card-play" aria-label="Jogar ${esc(j.titulo)}"><svg class="i"><use href="#i-play-filled"/></svg><span>Jogar</span></button>`;
      grade.appendChild(li);
      aplicarCapa(li.querySelector("img"), j, false);
    }
    $("#vazio").hidden = lista.length > 0;
  }

  function esc(s) { return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

  // ---------- painel ----------
  async function mostrar(id) {
    const j = jogos.find((x) => x.id === id);
    if (!j) return;
    selecionado = id;
    guardar("selecionado", id);
    grade.querySelectorAll(".card").forEach((c) => c.dataset.id === id ? c.setAttribute("aria-current", "true") : c.removeAttribute("aria-current"));

    aplicarCapa($("#painel-capa"), j, true);
    $("#painel-titulo").textContent = j.titulo;
    $("#painel-desc").textContent = j.descricao || "";

    // confere se os arquivos existem (só funciona servido por http)
    const aviso = $("#painel-aviso");
    aviso.hidden = true;
    if (location.protocol.startsWith("http")) {
      try {
        const r = await fetch(urlDoJogo(j), { method: "HEAD", cache: "no-store" });
        if (selecionado === id && !r.ok) {
          aviso.innerHTML = `Arquivos ainda não encontrados em <code>${esc(j.pasta)}</code>. Coloque o build do Eaglercraft nessa pasta.`;
          aviso.hidden = false;
        }
      } catch (e) {}
    }
  }

  function lancar(id) {
    const j = jogos.find((x) => x.id === id);
    if (!j) return;
    jogados[j.id] = (jogados[j.id] || 0) + 1;
    guardar("jogados", jogados);
    const destino = urlDoJogo(j);
    if (modo === "direto") location.href = destino;
    else if (modo === "aba") { window.open(destino, "_blank", "noopener"); mostrar(id); }
    else location.href = "jogo.html?id=" + encodeURIComponent(j.id);
  }

  // ---------- eventos ----------
  grade.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    if (e.target.closest(".card-play") || !largo.matches) lancar(card.dataset.id);
    else mostrar(card.dataset.id);
  });
  grade.addEventListener("dblclick", (e) => {
    const card = e.target.closest(".card");
    if (card && e.target.closest(".card-capa")) lancar(card.dataset.id);
  });

  $("#busca").addEventListener("input", render);
  // tipos (Classic, Beta, Cliente…) tirados do "selo" de cada jogo
  const tipos = {};
  for (const j of jogos) { const t = j.tipo || j.selo; if (t) tipos[t] = (tipos[t] || 0) + 1; }
  for (const [t, n] of Object.entries(tipos).sort((a, b) => b[1] - a[1])) $("#tipo").add(new Option(`${t} (${n})`, t));
  // ?tipo=Classic (vindo da página inicial) tem prioridade sobre o último filtro usado
  const tipoUrl = new URLSearchParams(location.search).get("tipo");
  $("#tipo").value = tipoUrl != null ? tipoUrl : ler("tipo", "");
  if ($("#tipo").selectedIndex < 0) $("#tipo").value = "";
  $("#tipo").addEventListener("change", () => { guardar("tipo", $("#tipo").value); render(); });
  $("#ordem").value = ler("ordem", "popular");
  $("#ordem").addEventListener("change", () => { guardar("ordem", $("#ordem").value); render(); });
  $("#lancar").addEventListener("click", () => lancar(selecionado));
  $("#jogar-agora").addEventListener("click", () => lancar(selecionado));
  $("#jogar-agora-menu").addEventListener("click", () => lancar(selecionado));

  // menu do celular
  const botaoMenu = $("#abrir-menu"), menuCel = $("#menu-celular");
  function abrirMenu(abrir) {
    menuCel.hidden = !abrir;
    botaoMenu.setAttribute("aria-expanded", String(abrir));
    botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  }
  botaoMenu.addEventListener("click", () => abrirMenu(menuCel.hidden));
  document.addEventListener("click", (e) => { if (!menuCel.hidden && !e.target.closest(".topo")) abrirMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menuCel.hidden) { abrirMenu(false); botaoMenu.focus(); } });
  matchMedia("(min-width: 640px)").addEventListener("change", (e) => { if (e.matches) abrirMenu(false); });

  // tema: claro, escuro ou sistema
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
  $("#tema").addEventListener("click", () => aplicarTema(raiz.dataset.tema === "claro" ? "escuro" : "claro"));
  document.querySelectorAll(".segmento button").forEach((b) => b.addEventListener("click", () => aplicarTema(b.dataset.tema)));

  // diálogos
  const config = $("#config");
  $("#abrir-config").addEventListener("click", () => {
    config.querySelector(`input[value="${modo}"]`).checked = true;
    config.showModal();
  });
  config.addEventListener("close", () => {
    const m = config.querySelector("input[name=modo]:checked");
    if (m) { modo = m.value; guardar("modo", modo); }
  });
  document.querySelectorAll("[data-abrir]").forEach((b) =>
    b.addEventListener("click", () => { abrirMenu(false); document.getElementById(b.dataset.abrir).showModal(); }));

  // teclado (tela larga): setas mudam a seleção
  document.addEventListener("keydown", (e) => {
    if (!largo.matches || e.target.matches("input, select, textarea") || document.querySelector("dialog[open]")) return;
    const cards = [...grade.querySelectorAll(".card")];
    const i = cards.findIndex((c) => c.dataset.id === selecionado);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const prox = cards[Math.max(0, Math.min(cards.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))];
      if (prox) { mostrar(prox.dataset.id); prox.querySelector(".card-capa").focus(); e.preventDefault(); }
    }
  });

  render();
  if (selecionado) mostrar(selecionado);

  // estatísticas do banco: deixa o "Popular" com dados reais e soma as partidas da conta
  if (window.Blocario) {
    window.Blocario.aoMudarConta(async () => {
      try {
        const r = await window.Blocario.api("stats");
        stats = r.jogos || {};
        for (const [jogoId, n] of Object.entries(r.minhas || {})) jogados[jogoId] = Math.max(jogados[jogoId] || 0, n);
        render();
      } catch (e) {}
    });
  }
})();
