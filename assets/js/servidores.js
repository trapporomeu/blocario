// Página Servidores: lista (api/servidores.js), votos, cadastro e o "online agora",
// que o navegador pergunta direto a cada servidor, do mesmo jeito que o jogo faz
// na tela Multiplayer (abre o WebSocket e manda "Accept: MOTD").
(function () {
  // "Entrar" aqui é entrar no servidor (em inglês, "Join"), não entrar na conta
  const ROTULO_ENTRAR = window.BlocarioIdioma && window.BlocarioIdioma.atual !== "pt" ? window.BlocarioIdioma.t("Entrar no servidor") : "Entrar";
  const B = window.Blocario;
  const $ = (s) => document.querySelector(s);
  const lista = $("#lista"), vazio = $("#vazio"), busca = $("#busca"), filtroVersao = $("#versao");

  // qual jogo abrir para cada versão
  const JOGO_DA_VERSAO = { "26.4": "26-4", "26.3": "26-3", "1.12": "l-eaglercraft-1-12-2-wasm-gc", "1.8": "l-eaglercraft-1-8-8", "1.5.2": "l-eaglercraft-1-5-2", "Outra": "l-eaglercraft-1-8-8" };
  const COR_MC = { 0: "#000", 1: "#00a", 2: "#0a0", 3: "#0aa", 4: "#a00", 5: "#a0a", 6: "#fa0", 7: "#aaa", 8: "#555", 9: "#55f", a: "#5f5", b: "#5ff", c: "#f55", d: "#f5f", e: "#ff5", f: "#fff" };

  let servidores = [], versoes = [];
  const status = new Map();   // id -> { estado: "carregando"|"online"|"offline"|"bloqueado", online, max, motd, icone }

  // ---------- "online agora" ----------
  function perguntar(s) {
    return new Promise((ok) => {
      if (location.protocol === "https:" && /^ws:/i.test(s.endereco)) return ok({ estado: "bloqueado" });
      let ws, fim = false, info = null;
      const terminar = (r) => { if (fim) return; fim = true; clearTimeout(t); try { ws.close(); } catch (e) {} ok(r); };
      const t = setTimeout(() => terminar(info || { estado: "offline" }), 6000);
      try { ws = new WebSocket(s.endereco); } catch (e) { return terminar({ estado: "offline" }); }
      ws.binaryType = "arraybuffer";
      ws.onopen = () => ws.send("Accept: MOTD");
      ws.onerror = () => terminar(info || { estado: "offline" });
      ws.onclose = () => terminar(info || { estado: "offline" });
      ws.onmessage = (e) => {
        if (typeof e.data === "string") {
          let j; try { j = JSON.parse(e.data); } catch (err) { return terminar({ estado: "online" }); }
          const d = j.data || {};
          info = { estado: "online", online: d.online, max: d.max, motd: [].concat(d.motd || []).slice(0, 2) };
          if (!d.icon) terminar(info);
        } else if (e.data.byteLength === 64 * 64 * 4) {
          const c = document.createElement("canvas"); c.width = c.height = 64;
          c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(e.data), 64, 64), 0, 0);
          info = Object.assign(info || { estado: "online" }, { icone: c.toDataURL() });
          terminar(info);
        }
      };
    });
  }
  async function perguntarTodos() {
    const fila = servidores.filter((s) => !status.has(s.id));
    fila.forEach((s) => status.set(s.id, { estado: "carregando" }));
    const trabalhar = async () => {
      for (let s; (s = fila.shift());) { status.set(s.id, await perguntar(s)); desenharStatus(s); }
    };
    await Promise.all(Array.from({ length: 6 }, trabalhar));
  }

  // ---------- desenho ----------
  function motdHtml(linha) {   // tira/usa os códigos de cor §
    let out = "", cor = null;
    const partes = String(linha).split("§");
    out += B.esc(partes[0]);
    for (const p of partes.slice(1)) {
      const c = p[0] && p[0].toLowerCase();
      if (COR_MC[c]) cor = COR_MC[c]; else if (c === "r") cor = null;
      const t = B.esc(p.slice(1));
      out += t ? (cor ? `<span style="color:${cor}">${t}</span>` : t) : "";
    }
    return out;
  }
  function iconePadrao(s) {
    const c = document.createElement("canvas"); c.width = c.height = 8;
    const g = c.getContext("2d");
    const h = B.matiz ? B.matiz(s.nome) : 120;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const n = ((x * 7 + y * 13 + s.id * 5) % 5);
      g.fillStyle = `hsl(${h} 45% ${y < 2 ? 48 + n * 3 : 28 + n * 3}%)`;
      g.fillRect(x, y, 1, 1);
    }
    return c.toDataURL();
  }

  function desenharStatus(s) {
    const li = lista.querySelector(`[data-id="${s.id}"]`);
    if (!li) return;
    const st = status.get(s.id) || { estado: "carregando" };
    const el = li.querySelector(".srv-online");
    el.dataset.estado = st.estado;
    el.textContent = st.estado === "online" ? (st.online != null ? `${st.online}/${st.max} online` : "Online")
      : st.estado === "offline" ? "Offline" : st.estado === "bloqueado" ? "Sem status (ws://)" : "Verificando…";
    if (st.motd && st.motd.length) {
      const m = li.querySelector(".srv-motd");
      m.innerHTML = st.motd.map(motdHtml).join("<br>");
      m.hidden = false;
    }
    if (st.icone) li.querySelector(".srv-icone").src = st.icone;
  }

  function filtrados() {
    const t = busca.value.trim().toLowerCase(), v = filtroVersao.value;
    return servidores.filter((s) => (!v || s.versao === v) &&
      (!t || (s.nome + " " + s.descricao + " " + s.endereco).toLowerCase().includes(t)));
  }

  function desenhar() {
    const itens = filtrados();
    lista.innerHTML = itens.map((s) => `
      <li class="srv" data-id="${s.id}">
        <span class="srv-pos">${servidores.indexOf(s) + 1}</span>
        <img class="srv-icone" src="${iconePadrao(s)}" alt="" width="48" height="48">
        <div class="srv-texto">
          <b><span translate="no">${B.esc(s.nome)}</span> <span class="selo">${B.esc(s.versao)}</span></b>
          <span class="srv-motd" translate="no" hidden></span>
          ${s.descricao ? `<small translate="no">${B.esc(s.descricao)}</small>` : ""}
          <span class="srv-info">
            <span class="srv-online" data-estado="carregando">Verificando…</span>
            <span>${s.votosMes} ${s.votosMes === 1 ? "voto" : "votos"} no mês</span>
            <span class="srv-endereco" translate="no">${B.esc(s.endereco)}</span>
          </span>
        </div>
        <div class="srv-acoes">
          ${s.meu ? `<button type="button" class="botao-icone" data-apagar title="Apagar o seu servidor" aria-label="Apagar o seu servidor"><svg class="i"><use href="#i-trash"/></svg></button>` : ""}
          <button type="button" class="btn btn-escuro" data-votar ${s.voteiHoje ? "disabled" : ""} title="${s.voteiHoje ? "Você já votou hoje" : "Votar neste servidor"}">
            <svg class="i"><use href="#i-thumb-up"/></svg><span>${s.voteiHoje ? "Votado" : "Votar"}</span>
          </button>
          <button type="button" class="btn btn-laranja" data-entrar-srv><svg class="i"><use href="#i-play-filled"/></svg><span translate="no">${ROTULO_ENTRAR}</span></button>
        </div>
      </li>`).join("");
    vazio.hidden = itens.length > 0;
    if (!servidores.length) vazio.querySelector("b").textContent = "Nenhum servidor por aqui ainda";
    else if (!itens.length) vazio.querySelector("b").textContent = "Nenhum servidor com essa busca";
    itens.forEach(desenharStatus);
  }

  async function carregar() {
    lista.setAttribute("aria-busy", "true");
    try {
      const r = await B.api("servidores");
      servidores = r.servidores; versoes = r.versoes;
      if (filtroVersao.options.length === 1)
        for (const v of versoes) filtroVersao.add(new Option(v === "Outra" ? "Outras" : v, v));
      const sel = $("#f-versao");
      if (!sel.options.length) for (const v of versoes) sel.add(new Option(v, v));
      desenhar();
      perguntarTodos();
    } catch (e) {
      lista.innerHTML = "";
      vazio.hidden = false;
      vazio.querySelector("b").textContent = "Não deu para carregar a lista";
      vazio.querySelector("p").textContent = e.message || "Tente de novo daqui a pouco.";
    }
    lista.setAttribute("aria-busy", "false");
  }

  // ---------- ações ----------
  lista.addEventListener("click", async (e) => {
    const li = e.target.closest(".srv");
    if (!li) return;
    const s = servidores.find((x) => x.id === Number(li.dataset.id));
    if (e.target.closest("[data-entrar-srv]")) {
      try { await navigator.clipboard.writeText(s.endereco); B.aviso("Endereço copiado! No jogo: Multiplayer › Direct Connect › cole.", "ok", 5000); }
      catch (err) { prompt((window.BlocarioIdioma ? window.BlocarioIdioma.t : (x) => x)("Copie o endereço do servidor:"), s.endereco); }
      setTimeout(() => { location.href = "../play/jogo.html?id=" + encodeURIComponent(JOGO_DA_VERSAO[s.versao] || "26-4"); }, 1200);
      return;
    }
    if (e.target.closest("[data-votar]")) {
      if (!B.conta) return B.abrirLogin({ motivo: "Entre para votar nos seus servidores favoritos." });
      try { await B.api("servidores", { metodo: "POST", corpo: { acao: "votar", id: s.id } }); B.aviso("Voto registrado. Valeu!", "ok"); }
      catch (err) { B.aviso(err.message, "erro"); }
      return carregar();
    }
    if (e.target.closest("[data-apagar]")) {
      if (!confirm((window.BlocarioIdioma ? window.BlocarioIdioma.t : (x) => x)("Apagar este servidor da lista? Os votos dele também somem.") + "\n\n" + s.nome)) return;
      try { await B.api("servidores", { metodo: "POST", corpo: { acao: "apagar", id: s.id } }); B.aviso("Servidor apagado.", "ok"); }
      catch (err) { B.aviso(err.message, "erro"); }
      carregar();
    }
  });

  const dialogo = $("#d-cadastrar"), form = $("#f-cadastrar");
  $("#cadastrar").addEventListener("click", () => {
    if (!B.conta) return B.abrirLogin({ motivo: "Entre para cadastrar o seu servidor." });
    dialogo.showModal();
  });
  dialogo.querySelector("[data-fechar]").addEventListener("click", () => dialogo.close());
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    const botao = $("#f-enviar");
    botao.disabled = true;
    try {
      await B.api("servidores", { metodo: "POST", corpo: { acao: "criar", ...dados } });
      dialogo.close(); form.reset();
      B.aviso("Servidor cadastrado!", "ok");
      carregar();
    } catch (err) { B.aviso(err.message, "erro", 5000); }
    botao.disabled = false;
  });

  busca.addEventListener("input", desenhar);
  filtroVersao.addEventListener("change", desenhar);
  // carrega quando a conta é conhecida (e de novo se você entrar ou sair: muda o "votado" e o "apagar")
  B.aoMudarConta(() => carregar());
})();
