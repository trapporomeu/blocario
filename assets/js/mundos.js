// Página Mundos: mundos compartilhados (o "Shared World" do Eaglercraft) que os jogadores
// divulgam enquanto estão jogando. Lista em api/mundos.js; cada anúncio some sozinho.
(function () {
  const I = window.BlocarioIdioma;
  const T = I ? I.t : (x) => x;
  const ROTULO_ENTRAR = I && I.atual !== "pt" ? T("Entrar no servidor") : "Entrar";
  const B = window.Blocario;
  const $ = (s) => document.querySelector(s);
  const lista = $("#lista"), vazio = $("#vazio"), busca = $("#busca"), filtroVersao = $("#versao"), filtroModo = $("#modo");

  // qual jogo abrir para cada versão (o mesmo da página Servidores)
  const JOGO_DA_VERSAO = { "26.4": "26-4", "26.3": "26-3", "1.12": "l-eaglercraft-1-12-2-wasm-gc", "1.8": "l-eaglercraft-1-8-8", "1.5.2": "l-eaglercraft-1-5-2", "Outra": "l-eaglercraft-1-8-8" };
  let mundos = [];

  function duracao(desde) {
    const min = Math.max(1, Math.round((Date.now() - new Date(desde)) / 60000));
    const h = Math.floor(min / 60), m = min % 60;
    return h ? `${h} h${m ? " " + m + " min" : ""}` : `${m} min`;
  }
  function icone(m) {
    const c = document.createElement("canvas"); c.width = c.height = 8;
    const g = c.getContext("2d");
    const h = B.matiz ? B.matiz(m.nome) : 120;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const n = (x * 7 + y * 13 + m.id * 5) % 5;
      // céu em cima, grama no meio, terra embaixo
      g.fillStyle = y < 3 ? `hsl(${200 + (h % 30)} 60% ${62 + n * 3}%)` : y < 4 ? `hsl(${95 + (h % 25)} 50% ${38 + n * 3}%)` : `hsl(28 35% ${26 + n * 3}%)`;
      g.fillRect(x, y, 1, 1);
    }
    return c.toDataURL();
  }

  function filtrados() {
    const t = busca.value.trim().toLowerCase(), v = filtroVersao.value, md = filtroModo.value;
    return mundos.filter((m) => (!v || m.versao === v) && (!md || m.modo === md) &&
      (!t || (m.nome + " " + m.descricao + " " + m.dono).toLowerCase().includes(t)));
  }

  function desenhar() {
    const itens = filtrados();
    lista.innerHTML = itens.map((m) => `
      <li class="srv" data-id="${m.id}">
        <img class="srv-icone" src="${icone(m)}" alt="" width="48" height="48">
        <div class="srv-texto">
          <b><span translate="no">${B.esc(m.nome)}</span> <span class="selo">${B.esc(m.versao)}</span> <span class="selo selo-modo">${B.esc(m.modo)}</span></b>
          ${m.descricao ? `<small translate="no">${B.esc(m.descricao)}</small>` : ""}
          <span class="srv-info">
            <span class="srv-online" data-estado="online">Ao vivo</span>
            <span>Aberto há ${duracao(m.criado)}</span>
            <span>por <span translate="no">${B.esc(m.dono)}</span></span>
            <span class="srv-endereco" translate="no">${B.esc(m.codigo)}</span>
            ${m.servidor ? `<span class="srv-endereco" translate="no" title="Relay">${B.esc(m.servidor)}</span>` : ""}
          </span>
        </div>
        <div class="srv-acoes">
          ${m.meu ? `<button type="button" class="botao-icone" data-apagar title="Tirar o seu mundo da lista" aria-label="Tirar o seu mundo da lista"><svg class="i"><use href="#i-trash"/></svg></button>
          <button type="button" class="btn btn-escuro" data-renovar title="Ainda está aberto: mais 6 horas na lista"><svg class="i"><use href="#i-clock"/></svg><span>Renovar</span></button>` : ""}
          <button type="button" class="btn btn-laranja" data-entrar-mundo><svg class="i"><use href="#i-play-filled"/></svg><span translate="no">${ROTULO_ENTRAR}</span></button>
        </div>
      </li>`).join("");
    vazio.hidden = itens.length > 0;
    vazio.querySelector("b").textContent = mundos.length ? "Nenhum mundo com essa busca" : "Nenhum mundo aberto agora";
    const cont = $("#contagem");
    cont.hidden = !mundos.length;
    cont.textContent = mundos.length === 1 ? "1 mundo ao vivo" : `${mundos.length} mundos ao vivo`;
  }

  async function carregar() {
    lista.setAttribute("aria-busy", "true");
    try {
      const r = await B.api("mundos");
      mundos = r.mundos;
      if (filtroVersao.options.length === 1) for (const v of r.versoes) filtroVersao.add(new Option(v === "Outra" ? "Outras" : v, v));
      if (filtroModo.options.length === 1) for (const m of r.modos) filtroModo.add(new Option(m, m));
      const sv = $("#f-versao"), sm = $("#f-modo");
      if (!sv.options.length) for (const v of r.versoes) sv.add(new Option(v, v));
      if (!sm.options.length) for (const m of r.modos) sm.add(new Option(m, m));
      desenhar();
    } catch (e) {
      lista.innerHTML = "";
      vazio.hidden = false;
      vazio.querySelector("b").textContent = "Não deu para carregar a lista";
      vazio.querySelector("p").textContent = e.message || "Tente de novo daqui a pouco.";
    }
    lista.setAttribute("aria-busy", "false");
  }

  lista.addEventListener("click", async (e) => {
    const li = e.target.closest(".srv");
    if (!li) return;
    const m = mundos.find((x) => x.id === Number(li.dataset.id));
    if (e.target.closest("[data-entrar-mundo]")) {
      try { await navigator.clipboard.writeText(m.codigo); B.aviso("Código copiado! No jogo: Multiplayer › Direct Connect › Join Shared World › cole.", "ok", 6000); }
      catch (err) { prompt(T("Copie o código do mundo:"), m.codigo); }
      setTimeout(() => { location.href = "../play/jogo.html?id=" + encodeURIComponent(JOGO_DA_VERSAO[m.versao] || "l-eaglercraft-1-8-8"); }, 1500);
      return;
    }
    if (e.target.closest("[data-renovar]")) {
      try { await B.api("mundos", { metodo: "POST", corpo: { acao: "renovar", id: m.id } }); B.aviso("Pronto: seu mundo fica mais 6 horas na lista.", "ok"); }
      catch (err) { B.aviso(err.message, "erro"); }
      return carregar();
    }
    if (e.target.closest("[data-apagar]")) {
      if (!confirm(T("Tirar este mundo da lista?") + "\n\n" + m.nome)) return;
      try { await B.api("mundos", { metodo: "POST", corpo: { acao: "apagar", id: m.id } }); B.aviso("Mundo tirado da lista.", "ok"); }
      catch (err) { B.aviso(err.message, "erro"); }
      carregar();
    }
  });

  const dialogo = $("#d-divulgar"), form = $("#f-divulgar");
  $("#divulgar").addEventListener("click", () => {
    if (!B.conta) return B.abrirLogin({ motivo: "Entre para divulgar o seu mundo." });
    dialogo.showModal();
  });
  dialogo.querySelector("[data-fechar]").addEventListener("click", () => dialogo.close());
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    const botao = $("#f-enviar");
    botao.disabled = true;
    try {
      await B.api("mundos", { metodo: "POST", corpo: { acao: "criar", ...dados } });
      dialogo.close(); form.reset();
      B.aviso("Mundo divulgado! Ele fica 6 horas na lista.", "ok");
      carregar();
    } catch (err) { B.aviso(err.message, "erro", 5000); }
    botao.disabled = false;
  });

  busca.addEventListener("input", desenhar);
  filtroVersao.addEventListener("change", desenhar);
  filtroModo.addEventListener("change", desenhar);
  B.aoMudarConta(() => carregar());
  // a lista muda sozinha (mundos fecham e abrem): atualiza a cada minuto com a aba aberta
  setInterval(() => { if (!document.hidden && !dialogo.open) carregar(); }, 60000);
})();
