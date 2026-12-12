// Página do jogo: abre o Eaglercraft num iframe, com barra de controles,
// status da nuvem, backup dos mundos e anúncios. Amigos/mensagens: assets/js/barra-jogo.js (dentro do jogo)
(function () {
  const RAIZ = "../";
  const $ = (s) => document.querySelector(s);
  const B = window.Blocario, N = window.BlocarioNuvem, A = window.BlocarioAnuncios;

  const id = new URLSearchParams(location.search).get("id");
  const jogo = (window.BLOCARIO_JOGOS || []).find((x) => x.id === id);
  const tela = $("#tela");

  if (!jogo) {
    $("#tela-status").textContent = "Jogo não encontrado.";
    document.querySelector(".tela-capa-texto .i").remove();
    return;
  }

  const urlJogo = (/^https?:/.test(jogo.pasta) ? "" : RAIZ) + jogo.pasta.replace(/\/?$/, "/") + (jogo.arquivo || "index.html");
  const filtroMundos = new RegExp((jogo.nuvem && jogo.nuvem.bancos) || "worlds", "i");
  const nuvemLigada = !jogo.nuvem || jogo.nuvem.ligada !== false;

  document.title = jogo.titulo + " · Blocário";
  $("#barra-nome").textContent = jogo.nome;
  $("#d-antes-nome").textContent = jogo.titulo;

  // capa enquanto carrega (imagem do catálogo ou a arte gerada)
  (function () {
    const img = $("#tela-capa-img");
    const gerada = () => { const c = document.createElement("canvas"); window.BlocarioCapas.desenhar(c, jogo); img.src = c.toDataURL(); img.classList.add("pixel"); };
    const src = jogo.capaLarga || jogo.capa;
    if (!src) return gerada();
    img.onerror = gerada;
    img.src = RAIZ + src;
  })();

  // ---------- tema ----------
  const raiz = document.documentElement;
  $("#tema").addEventListener("click", () => {
    const t = raiz.dataset.tema === "claro" ? "escuro" : "claro";
    raiz.dataset.tema = t; raiz.dataset.temaEscolhido = t;
    try { localStorage.setItem("blocario.tema", t); } catch (e) {}
  });

  // ---------- diálogos simples ----------
  document.querySelectorAll("dialog [data-fechar]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d && d.id !== "d-antes") d.close(); }));

  // ---------- iframe do jogo ----------
  let iframe = null;
  let partidaId = null, inicioPartida = 0;

  function status(texto, girando = true) {
    $("#tela-status").textContent = texto;
    document.querySelector(".tela-capa-texto .i").style.display = girando ? "" : "none";
  }

  async function arquivosExistem() {
    try { const r = await fetch(urlJogo, { method: "HEAD", cache: "no-store" }); return r.ok; }
    catch (e) { return true; }      // aberto sem servidor: tenta assim mesmo
  }

  function iniciarJogo() {
    $("#tela-capa").hidden = false;
    status("Carregando o jogo…");
    iframe = document.createElement("iframe");
    iframe.title = jogo.titulo;
    iframe.allow = "fullscreen; pointer-lock; autoplay; gamepad; clipboard-read; clipboard-write; microphone";
    iframe.allowFullscreen = true;
    iframe.src = urlJogo;
    iframe.addEventListener("load", () => {
      if (iframe.src === "about:blank" || !iframe.isConnected) return;
      $("#tela-capa").hidden = true;
      iframe.focus();
      registrarPartida();
    });
    tela.appendChild(iframe);
  }

  function pararJogo() {
    return new Promise((ok) => {
      if (!iframe) return ok();
      const f = iframe;
      iframe = null;
      f.src = "about:blank";
      setTimeout(() => { f.remove(); ok(); }, 400);   // dá tempo de o jogo fechar o banco
    });
  }

  // ---------- estatísticas ----------
  async function registrarPartida() {
    try {
      const r = await B.api("stats", { metodo: "POST", corpo: { acao: "inicio", jogo: jogo.id } });
      partidaId = r.id; inicioPartida = Date.now();
    } catch (e) {}
  }
  function fecharPartida() {
    if (!partidaId) return;
    const corpo = JSON.stringify({ acao: "fim", id: partidaId, segundos: Math.round((Date.now() - inicioPartida) / 1000) });
    try { navigator.sendBeacon(RAIZ + "api/stats", new Blob([corpo], { type: "application/json" })); } catch (e) {}
  }
  setInterval(fecharPartida, 60000);
  addEventListener("pagehide", fecharPartida);

  // ---------- barra ----------
  $("#b-tela-cheia").addEventListener("click", () => {
    const alvo = tela;
    (document.fullscreenElement ? document.exitFullscreen() : alvo.requestFullscreen({ navigationUI: "hide" })).catch(() => {});
  });
  $("#b-controles").addEventListener("click", () => $("#d-controles").showModal());
  $("#b-recarregar").addEventListener("click", async () => { await pararJogo(); iniciarJogo(); });
  $("#b-sair").addEventListener("click", sair);

  const maisLista = $("#mais-lista"), bMais = $("#b-mais");
  function abrirMais(abrir) { maisLista.hidden = !abrir; bMais.setAttribute("aria-expanded", String(abrir)); }
  bMais.addEventListener("click", (e) => { e.stopPropagation(); abrirMais(maisLista.hidden); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".mais")) abrirMais(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrirMais(false); });
  maisLista.addEventListener("click", (e) => {
    const b = e.target.closest("[data-acao]");
    if (!b) return;
    abrirMais(false);
    ({ salvar: () => salvar(true), restaurar: () => escolherBackup(true), baixar: baixarArquivo,
       importar: () => $("#arquivo-backup").click(), "nova-aba": () => window.open(urlJogo, "_blank", "noopener") })[b.dataset.acao]();
  });

  // ---------- nuvem ----------
  const nuvemEl = $("#nuvem-status");
  let salvando = false, ultimoSalvo = null;
  const hora = (d) => new Date(d).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const dataHora = (d) => new Date(d).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  const mb = (n) => (n / 1048576).toFixed(n > 10485760 ? 0 : 1) + " MB";

  function estadoNuvem(estado, texto) {
    const icones = { off: "cloud-off", ok: "cloud-check", enviando: "cloud-upload", baixando: "cloud-download", erro: "cloud-off", carregando: "cloud" };
    nuvemEl.dataset.estado = estado;
    nuvemEl.querySelector("use").setAttribute("href", "#i-" + (icones[estado] || "cloud"));
    nuvemEl.querySelector("span").textContent = texto;
    nuvemEl.title = texto;
  }

  nuvemEl.addEventListener("click", () => {
    if (!B.apiDisponivel) return B.aviso("A nuvem precisa do servidor (API) para funcionar.", "erro");
    if (!B.conta) return B.abrirLogin({ motivo: "Entre para salvar seus mundos na nuvem e jogar em qualquer navegador." });
    salvar(true);
  });

  async function salvar(manual) {
    if (!nuvemLigada || salvando) return;
    if (!B.conta) { if (manual) B.abrirLogin({ motivo: "Entre para salvar seus mundos na nuvem." }); return; }
    salvando = true;
    estadoNuvem("enviando", "Salvando…");
    try {
      const r = await N.enviar(jogo.id, filtroMundos, (p, txt) => estadoNuvem("enviando", txt));
      if (r.vazio) { estadoNuvem("ok", "Nenhum mundo ainda"); if (manual) B.aviso("Você ainda não tem mundos para salvar."); }
      else {
        ultimoSalvo = Date.now();
        estadoNuvem("ok", "Salvo às " + hora(ultimoSalvo));
        if (manual) B.aviso(r.semMudancas ? "Nada mudou desde o último backup." : `Mundos salvos na nuvem (${mb(r.bytes.length)}).`, "ok");
      }
    } catch (e) {
      console.error(e);
      estadoNuvem("erro", "Erro ao salvar");
      if (manual) B.aviso("Não deu para salvar: " + e.message, "erro", 6000);
    } finally {
      salvando = false;
    }
  }
  // salva sozinho a cada 10 minutos
  setInterval(() => { if (iframe && B.conta) salvar(false); }, 10 * 60 * 1000);

  async function escolherBackup(manual) {
    if (!B.conta) { B.abrirLogin({ motivo: "Entre para ver seus mundos na nuvem." }); return false; }
    let saves;
    try { saves = await N.listarNuvem(jogo.id); }
    catch (e) { B.aviso(e.message, "erro"); return false; }
    if (!saves.length) { if (manual) B.aviso("Você ainda não tem backup deste jogo na nuvem."); return false; }

    const d = $("#d-restaurar");
    $("#d-restaurar-texto").textContent = manual
      ? "Restaurar troca os mundos deste navegador pelos do backup."
      : "Encontramos mundos seus na nuvem. Quer trazer para este navegador?";
    $("#d-restaurar-nao").textContent = manual ? "Cancelar" : "Começar do zero";
    const lista = $("#d-restaurar-lista");
    lista.innerHTML = saves.map((s, i) => `
      <li><button type="button" class="save-item" data-i="${i}">
        <svg class="i"><use href="#i-cloud-download"/></svg>
        <span><b>${dataHora(s.criado_em)}</b><small>${mb(s.tamanho)}${i === 0 ? " · mais recente" : ""}</small></span>
      </button></li>`).join("");
    return new Promise((ok) => {
      let escolhido = null;
      lista.onclick = (e) => { const b = e.target.closest(".save-item"); if (b) { escolhido = saves[+b.dataset.i]; d.close(); } };
      d.addEventListener("close", async function fechar() {
        d.removeEventListener("close", fechar);
        if (!escolhido) return ok(false);
        await restaurar(escolhido);
        ok(true);
      });
      d.showModal();
    });
  }

  async function restaurar(save) {
    const jogando = !!iframe;
    $("#tela-capa").hidden = false;
    await pararJogo();
    try {
      estadoNuvem("baixando", "Baixando…");
      status("Baixando seus mundos…");
      const bytes = await N.baixar(jogo.id, save, (p, t) => status(t));
      status("Restaurando…");
      await N.importar(bytes, filtroMundos);
      estadoNuvem("ok", "Restaurado de " + dataHora(save.criado_em));
      B.aviso("Mundos restaurados!", "ok");
    } catch (e) {
      console.error(e);
      estadoNuvem("erro", "Erro ao restaurar");
      B.aviso("Não deu para restaurar: " + e.message, "erro", 7000);
    }
    if (jogando || iniciado) iniciarJogo();
  }

  async function baixarArquivo() {
    try {
      B.aviso("Preparando o arquivo…");
      const p = await N.exportar(filtroMundos);
      if (!p.registros) return B.aviso("Você ainda não tem mundos para baixar.");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([p.bytes], { type: "application/octet-stream" }));
      a.download = `blocario-${jogo.id}-mundos-${new Date().toISOString().slice(0, 10)}.blocario`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    } catch (e) { B.aviso("Erro: " + e.message, "erro"); }
  }

  $("#arquivo-backup").addEventListener("change", async (e) => {
    const arq = e.target.files[0];
    e.target.value = "";
    if (!arq) return;
    if (!confirm("Isso troca os mundos deste navegador pelos do arquivo. Continuar?")) return;
    $("#tela-capa").hidden = false;
    status("Importando backup…");
    await pararJogo();
    try {
      await N.importar(new Uint8Array(await arq.arrayBuffer()), filtroMundos);
      B.aviso("Backup importado!", "ok");
    } catch (err) { B.aviso("Arquivo inválido: " + err.message, "erro", 6000); }
    iniciarJogo();
  });

  async function sair() {
    if (B.conta && iframe) {
      B.aviso("Salvando seus mundos antes de sair…");
      await salvar(false);
    }
    fecharPartida();
    location.href = "./";
  }

  // ---------- conta ----------
  // A barra de conta fica dentro do jogo (assets/js/barra-jogo.js). Quando você entra ou sai
  // por lá, o jogo avisa aqui; quando entra ou sai pelo topo do site, avisamos o jogo.
  addEventListener("message", (e) => {
    if (e.origin === location.origin && e.data && e.data.blocario === "conta-mudou" && e.source !== window) B.recarregar();
  });
  let contaAnterior;
  B.aoMudarConta((conta) => {
    const id = conta ? conta.id + conta.nome : null;
    if (contaAnterior !== undefined && id !== contaAnterior && iframe && vivo(iframe)) {
      try { iframe.contentWindow.postMessage({ blocario: "conta-mudou" }, location.origin); } catch (err) {}
    }
    contaAnterior = id;
  });
  function vivo(f) { return f.isConnected && f.contentWindow; }
  B.aoMudarConta((conta) => {
    const temApi = B.apiDisponivel;
    if (!nuvemLigada || !temApi) estadoNuvem("off", temApi ? "Nuvem desligada" : "Só neste navegador");
    else if (!conta) estadoNuvem("off", "Você não entrou");
    else if (!salvando) estadoNuvem(ultimoSalvo ? "ok" : "carregando", ultimoSalvo ? "Salvo às " + hora(ultimoSalvo) : "Nuvem ligada");
  });

  // espera o estado da conta (no máximo 3 s)
  function contaPronta() {
    return new Promise((ok) => {
      if (B.conta !== undefined) return ok();
      const t = setTimeout(ok, 3000);
      B.aoMudarConta(() => { clearTimeout(t); ok(); });
    });
  }

  // ---------- anúncio antes do jogo ----------
  function antesDoJogo() {
    return new Promise((ok) => {
      if (!A || !A.ativo("antesDoJogo")) return ok();
      const d = $("#d-antes"), pular = $("#d-antes-pular");
      d.showModal();
      A.iniciar(d);
      let s = A.segundosAntes;
      const tic = () => {
        if (s <= 0) { pular.disabled = false; pular.textContent = "Jogar"; return; }
        pular.textContent = `Pular (${s--})`;
        setTimeout(tic, 1000);
      };
      tic();
      pular.onclick = () => { d.close(); ok(); };
      d.addEventListener("cancel", (e) => { if (pular.disabled) e.preventDefault(); });
    });
  }

  // ---------- começo ----------
  let iniciado = false;
  (async function () {
    if (!(await arquivosExistem())) {
      status(`Os arquivos deste jogo ainda não estão em ${jogo.pasta}`, false);
      return;
    }
    await antesDoJogo();
    await contaPronta();
    // tem backup na nuvem e nenhum mundo aqui? oferece trazer
    if (nuvemLigada && B.conta && !(await N.temMundosLocais(filtroMundos))) {
      status("Procurando seus mundos na nuvem…");
      await escolherBackup(false);
    }
    iniciado = true;
    if (!iframe) iniciarJogo();
  })();
})();
