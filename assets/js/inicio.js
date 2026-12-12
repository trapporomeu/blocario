// Página inicial: destaques, números, mais jogados, épocas e a chamada das skins.
(function () {
  const $ = (s) => document.querySelector(s);
  const jogos = window.BLOCARIO_JOGOS || [];
  const porId = (id) => jogos.find((j) => j.id === id);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const linkJogo = (j) => "play/jogo.html?id=" + encodeURIComponent(j.id);
  const ler = (k, p) => { try { const v = localStorage.getItem("blocario." + k); return v == null ? p : JSON.parse(v); } catch (e) { return p; } };

  // capas em pixel art (as mesmas da lista de jogos)
  const capas = {};
  function capa(j) {
    if (!capas[j.id]) {
      const c = document.createElement("canvas");
      window.BlocarioCapas.desenhar(c, j);
      capas[j.id] = c;
    }
    return capas[j.id];
  }

  // "Jogar agora" abre o último jogo escolhido na página Jogar (ou o 26.3)
  const escolhido = porId(ler("selecionado", "")) || porId("26-3") || jogos[0];
  if (escolhido) document.querySelectorAll("[data-jogar-agora]").forEach((a) => a.href = linkJogo(escolhido));
  document.querySelectorAll("[data-total-jogos]").forEach((b) => b.textContent = jogos.length);

  // ---------- fundo do topo: várias capas lado a lado, desfocadas ----------
  const fundo = $("#heroi-fundo");
  const biomas = ["campo", "neve", "nether", "cerejeira", "oceano", "deserto", "floresta", "fim"];
  fundo.width = 32 * 10 * biomas.length; fundo.height = 42 * 10;
  const gf = fundo.getContext("2d");
  biomas.forEach((b, i) => gf.drawImage(capa({ id: "fundo-" + b, bioma: b }), i * 320, 0));

  // ---------- leque com 3 jogos em destaque ----------
  const destaques = ["l-eaglercraft-1-8-8", "26-3", "l-eaglercraft-1-12-2-wasm-gc"].map(porId).filter(Boolean);
  const leque = $("#leque");
  destaques.forEach((j, i) => {
    const li = document.createElement("li");
    li.className = "leque-carta" + (i === 1 ? " meio" : "");
    li.innerHTML = `<a href="${linkJogo(j)}" aria-label="Jogar ${esc(j.titulo)}">
        <span class="leque-capa"></span>
        <span class="leque-rodape"><b>${esc(j.nome)}</b><span class="leque-play"><svg class="i"><use href="#i-play-filled"/></svg></span></span>
      </a>`;
    li.querySelector(".leque-capa").append(capa(j));
    leque.append(li);
  });

  // ---------- mais jogados ----------
  function ranking(stats) {
    const pontos = (j) => ((stats[j.id] && stats[j.id].partidas) || 0) * 10 + (j.popularidade || 0);
    const top = jogos.slice().sort((a, b) => pontos(b) - pontos(a)).slice(0, 6);
    $("#ranking").innerHTML = "";
    top.forEach((j, i) => {
      const li = document.createElement("li");
      const p = stats[j.id] && stats[j.id].partidas;
      li.innerHTML = `
        <span class="ranking-pos">${i + 1}</span>
        <span class="ranking-capa"></span>
        <span class="ranking-texto">
          <b>${esc(j.titulo)}</b>
          <small>${esc(j.selo || "")}${p ? ` · ${p} partida${p > 1 ? "s" : ""} no mês` : ""}</small>
        </span>
        <a class="btn btn-laranja" href="${linkJogo(j)}"><svg class="i"><use href="#i-play-filled"/></svg> Jogar</a>`;
      li.querySelector(".ranking-capa").append(capa(j).cloneNode());
      li.querySelector(".ranking-capa canvas").getContext("2d").drawImage(capa(j), 0, 0);
      $("#ranking").append(li);
    });
  }
  ranking({});

  // ---------- épocas (os tipos da lista) ----------
  const EPOCAS = [
    ["Pré-Classic", "2009", "As primeiras versões de teste", "caverna"],
    ["Classic", "2009", "Só construir, sem monstros nem fome", "campo"],
    ["Indev", "2010", "Chegam o crafting e os mobs", "floresta"],
    ["Alpha", "2010", "Sobrevivência, redstone e o Nether", "deserto"],
    ["Beta", "2010–2011", "Camas, pistões, fome e vilas", "oceano"],
    ["Versão", "2011 → hoje", "Do 1.0 ao 26.3, com o 1.8.8 do PvP", "neve"],
    ["Cliente", "comunidade", "Clientes PvP com mods e mais FPS", "nether"],
    ["Especial", "extras", "Mobile, 4k, Scratch e outros", "cerejeira"]
  ];
  const conta = {};
  for (const j of jogos) { const t = j.tipo || j.selo; conta[t] = (conta[t] || 0) + 1; }
  for (const [tipo, ano, desc, bioma] of EPOCAS) {
    if (!conta[tipo]) continue;
    const li = document.createElement("li");
    li.innerHTML = `<a href="play/?tipo=${encodeURIComponent(tipo)}">
        <span class="epoca-capa"></span>
        <span class="epoca-texto"><small>${esc(ano)}</small><b>${esc(tipo === "Versão" ? "Versões" : tipo === "Cliente" ? "Clientes" : tipo === "Especial" ? "Especiais" : tipo)}</b><span>${esc(desc)}</span><em>${conta[tipo]} jogo${conta[tipo] > 1 ? "s" : ""}</em></span>
      </a>`;
    li.querySelector(".epoca-capa").append(capa({ id: "epoca-" + tipo, bioma }));
    $("#epocas").append(li);
  }

  // ---------- números e ranking com dados reais ----------
  const fmt = (n) => Number(n).toLocaleString("pt-BR");
  if (window.Blocario) {
    window.Blocario.api("stats").then((r) => {
      if (r.total) {
        $("#n-partidas").textContent = fmt(r.total.partidas);
        $("#n-jogadores").textContent = fmt(r.total.contas);
        $("#n-agora").textContent = fmt(r.total.agora || 0);
      }
      ranking(r.jogos || {});
    }).catch(() => {
      // site sem servidor: mostra só o número de jogos
      document.querySelectorAll("#n-partidas, #n-jogadores, #n-agora").forEach((b) => b.closest(".numero").hidden = true);
    });
  }

  // ---------- servidores mais votados ----------
  if (window.Blocario) {
    window.Blocario.api("servidores").then((r) => {
      const top = (r.servidores || []).slice(0, 6);
      if (!top.length) return;
      const esc = window.Blocario.esc;
      $("#ranking-servidores").innerHTML = top.map((s, i) => `
        <li>
          <span class="ranking-pos">${i + 1}</span>
          <span class="ranking-texto">
            <b translate="no">${esc(s.nome)}</b>
            <small>${esc(s.versao)} · ${s.votosMes} ${s.votosMes === 1 ? "voto" : "votos"} no mês</small>
          </span>
          <a class="btn btn-laranja" href="servidores/"><svg class="i"><use href="#i-server"/></svg> Ver</a>
        </li>`).join("");
      $("#secao-servidores").hidden = false;
    }).catch(() => {});
  }

  // ---------- chamada das skins: um boneco girando ----------
  const S = window.BlocarioSkins;
  if (S && window.BlocarioVisor3D) {
    const visor = window.BlocarioVisor3D($("#chamada-visor"));
    let i = Math.floor(Math.random() * S.lista.length);
    const mostrar = () => visor.mostrar(S.gerar(S.lista[i % S.lista.length]));
    mostrar();
    $("#outra-skin").addEventListener("click", () => { i++; mostrar(); visor.reiniciar(); });
    // só anima quando aparece na tela
    new IntersectionObserver((v) => visor.girar(v[0].isIntersecting)).observe($("#chamada-visor"));
  }
})();
