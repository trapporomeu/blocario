// Barra do Blocário DENTRO do jogo (canto de cima, à esquerda), como a do eaglercraft.com:
//   [ rosto ⊘ Nome ▾ ] [ 🔗 ] [ Amigos ] [ Mensagens ]
// No 26.3 este arquivo é carregado pelo próprio HTML do jogo (games/26.3/index.html) e a barra
// só aparece no menu principal. Nos outros jogos quem coloca é a página do jogo (assets/js/jogo.js),
// no "modo simples": só o botão da conta fica à mostra (o resto abre ao passar o mouse) e a barra
// some enquanto você joga (mouse preso). Não depende de nenhum outro script do site.
(function () {
  if (window.__barraBlocario) return;
  window.__barraBlocario = true;
  // Inside CoalLauncher (play.html / launch.html) the launcher has its own bar under the game, and friends,
  // messages and backups are on their own pages: this old bar stays hidden there.
  try { if (window.top !== window && /\/(play|launch)\.html$/.test(window.top.location.pathname)) return; } catch (e) {}

  const API = new URL("../../api/", document.currentScript.src).href;
  const SITE = new URL("../../", document.currentScript.src).href;
  const simples = window.__blocarioModo === "simples";
  const dentroDoSite = (() => { try { return window.top !== window && !!window.top.location.href; } catch (e) { return false; } })();

  // ---------- utilidades ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  async function api(caminho, corpo) {
    let r;
    try {
      r = await fetch(API + caminho, {
        method: corpo ? "POST" : "GET",
        headers: corpo ? { "Content-Type": "application/json" } : undefined,
        body: corpo ? JSON.stringify(corpo) : undefined,
        credentials: "same-origin"
      });
    } catch (e) { throw Object.assign(new Error("Sem conexão com o servidor."), { status: 0 }); }
    let d = null;
    try { d = await r.json(); } catch (e) {}
    if (!r.ok) throw Object.assign(new Error((d && d.erro) || "Algo deu errado."), { status: r.status });
    return d;
  }
  function avisarSite() {   // a página do site (fora do jogo) atualiza o botão de conta dela
    try { if (dentroDoSite) window.top.postMessage({ blocario: "conta-mudou" }, location.origin); } catch (e) {}
  }

  // Rosto de 8x8 pixels gerado a partir do nome (desenho próprio, não é skin da Mojang)
  function rosto(nome, tamanho) {
    const c = document.createElement("canvas");
    c.width = c.height = 8;
    c.className = "bj-rosto";
    if (tamanho) c.style.width = c.style.height = tamanho + "px";
    else { c.classList.add("bj-px"); c.style.setProperty("--w", 8); c.style.setProperty("--h", 8); }
    const g = c.getContext("2d");
    let h = 7;
    for (const ch of String(nome || "?")) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const peles = ["#f1c7a0", "#d9a074", "#b77b52", "#8d5a3b", "#5e3a26"];
    const cabelos = ["#2b1d14", "#5a3a1e", "#a8742f", "#d8c07a", "#1c1c1c", "#7a2f1f", "#3b4a8a"];
    const olhos = ["#2f6fd6", "#3a8f3a", "#6b4a2a", "#222"];
    const pele = peles[h % peles.length], cabelo = cabelos[(h >> 3) % cabelos.length], olho = olhos[(h >> 6) % olhos.length];
    g.fillStyle = pele; g.fillRect(0, 0, 8, 8);
    g.fillStyle = cabelo; g.fillRect(0, 0, 8, 2); g.fillRect(0, 2, 1, 2); g.fillRect(7, 2, 1, 2);
    if ((h >> 9) & 1) g.fillRect(1, 2, 2, 1);
    g.fillStyle = "#fff"; g.fillRect(1, 4, 2, 1); g.fillRect(5, 4, 2, 1);
    g.fillStyle = olho; g.fillRect(2, 4, 1, 1); g.fillRect(5, 4, 1, 1);
    g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(3, 5, 2, 1);
    g.fillStyle = "#7a3b2e"; g.fillRect(3, 6, 2, 1);
    return c;
  }

  // Ícones Tabler (MIT), desenhados em linha como no eaglercraft
  const ic = {
    seta: '<path d="M6 9l6 6l6 -6"/>',
    off: '<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>',
    on: '<circle cx="12" cy="12" r="9"/><path d="M9 12l2 2l4 -4"/>',
    link: '<path d="M9 15l6 -6"/><path d="M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"/><path d="M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"/>',
    amigos: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M21 21v-2a4 4 0 0 0 -3 -3.85"/>',
    msg: '<path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z"/>',
    x: '<path d="M18 6l-12 12"/><path d="M6 6l12 12"/>',
    voltar: '<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>',
    enviar: '<path d="M10 14l11 -11"/><path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5"/>',
    lixo: '<path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/>',
    sair: '<path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"/><path d="M9 12h12l-3 -3"/><path d="M18 15l3 -3"/>',
    lapis: '<path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/>'
  };
  const svg = (n) => `<svg class="bj-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;

  // ---------- montagem ----------
  const raiz = document.createElement("div");
  raiz.className = simples ? "bj bj-simples" : "bj";
  raiz.innerHTML = `
    <div class="bj-barra" role="toolbar" aria-label="Conta e amigos do Blocário">
      <button type="button" class="bj-botao" data-painel="conta" aria-expanded="false" title="Sua conta">
        <span data-rosto></span><span data-estado></span><span class="bj-nome" data-nome></span><span data-ic="seta"></span>
      </button>
      <button type="button" class="bj-botao bj-quadrado" data-link title="Copiar o link do jogo para chamar um amigo" aria-label="Copiar o link do jogo"><span data-ic="link"></span></button>
      <button type="button" class="bj-botao" data-painel="amigos" aria-expanded="false" aria-label="Amigos"><span data-ic="amigos"></span><span data-txt="Amigos"></span><span class="bj-badge" data-badge-amigos hidden></span></button>
      <button type="button" class="bj-botao" data-painel="mensagens" aria-expanded="false" aria-label="Mensagens"><span data-ic="msg"></span><span data-txt="Mensagens"></span><span class="bj-badge" data-badge-msg hidden></span></button>
    </div>
    <section class="bj-painel" hidden></section>
    <div class="bj-aviso" role="status" aria-live="polite" hidden></div>`;
  // ---------- letras e ícones em pixel (desenho próprio, no estilo dos jogos de bloco) ----------
  // Cada letra tem 7 linhas (+1 para a "perninha" do g, p, q, y, j). "#" = pixel aceso.
  const L = (s) => s.split("|");
  const LETRAS = {
    A: L(".###.|#...#|#...#|#####|#...#|#...#|#...#"), B: L("####.|#...#|####.|#...#|#...#|#...#|####."),
    C: L(".###.|#...#|#....|#....|#....|#...#|.###."), D: L("####.|#...#|#...#|#...#|#...#|#...#|####."),
    E: L("#####|#....|###..|#....|#....|#....|#####"), F: L("#####|#....|###..|#....|#....|#....|#...."),
    G: L(".####|#....|#..##|#...#|#...#|#...#|.####"), H: L("#...#|#...#|#####|#...#|#...#|#...#|#...#"),
    I: L("###|.#.|.#.|.#.|.#.|.#.|###"), J: L("....#|....#|....#|....#|....#|#...#|.###."),
    K: L("#...#|#..#.|###..|#..#.|#...#|#...#|#...#"), L: L("#....|#....|#....|#....|#....|#....|#####"),
    M: L("#...#|##.##|#.#.#|#...#|#...#|#...#|#...#"), N: L("#...#|##..#|#.#.#|#..##|#...#|#...#|#...#"),
    O: L(".###.|#...#|#...#|#...#|#...#|#...#|.###."), P: L("####.|#...#|####.|#....|#....|#....|#...."),
    Q: L(".###.|#...#|#...#|#...#|#...#|#..#.|.##.#"), R: L("####.|#...#|####.|#...#|#...#|#...#|#...#"),
    S: L(".####|#....|.###.|....#|....#|#...#|.###."), T: L("#####|..#..|..#..|..#..|..#..|..#..|..#.."),
    U: L("#...#|#...#|#...#|#...#|#...#|#...#|.###."), V: L("#...#|#...#|#...#|#...#|#...#|.#.#.|..#.."),
    W: L("#...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#"), X: L("#...#|.#.#.|..#..|.#.#.|#...#|#...#|#...#"),
    Y: L("#...#|.#.#.|..#..|..#..|..#..|..#..|..#.."), Z: L("#####|....#|...#.|..#..|.#...|#....|#####"),
    a: L(".....|.....|.###.|....#|.####|#...#|.####"), b: L("#....|#....|#.##.|##..#|#...#|#...#|####."),
    c: L(".....|.....|.###.|#...#|#....|#...#|.###."), d: L("....#|....#|.##.#|#..##|#...#|#...#|.####"),
    e: L(".....|.....|.###.|#...#|#####|#....|.####"), f: L("..##|.#..|####|.#..|.#..|.#..|.#.."),
    g: L(".....|.....|.####|#...#|#...#|.####|....#|####."), h: L("#....|#....|#.##.|##..#|#...#|#...#|#...#"),
    i: L("#|.|#|#|#|#|#"), j: L("....|...#|....|...#|...#|...#|#..#|.##."),
    k: L("#...|#...|#..#|#.#.|##..|#.#.|#..#"), l: L("#.|#.|#.|#.|#.|#.|.#"),
    m: L(".....|.....|##.#.|#.#.#|#.#.#|#...#|#...#"), n: L(".....|.....|####.|#...#|#...#|#...#|#...#"),
    o: L(".....|.....|.###.|#...#|#...#|#...#|.###."), p: L(".....|.....|#.##.|##..#|#...#|####.|#....|#...."),
    q: L(".....|.....|.##.#|#..##|#...#|.####|....#|....#"), r: L(".....|.....|#.##.|##..#|#....|#....|#...."),
    s: L(".....|.....|.####|#....|.###.|....#|####."), t: L(".#.|.#.|###|.#.|.#.|.#.|..#"),
    u: L(".....|.....|#...#|#...#|#...#|#...#|.####"), v: L(".....|.....|#...#|#...#|#...#|.#.#.|..#.."),
    w: L(".....|.....|#...#|#...#|#.#.#|#.#.#|.####"), x: L(".....|.....|#...#|.#.#.|..#..|.#.#.|#...#"),
    y: L(".....|.....|#...#|#...#|#...#|.####|....#|####."), z: L(".....|.....|#####|...#.|..#..|.#...|#####"),
    0: L(".###.|#...#|#..##|#.#.#|##..#|#...#|.###."), 1: L("..#..|.##..|..#..|..#..|..#..|..#..|#####"),
    2: L(".###.|#...#|....#|..##.|.#...|#....|#####"), 3: L(".###.|#...#|....#|..##.|....#|#...#|.###."),
    4: L("...##|..#.#|.#..#|#...#|#####|....#|....#"), 5: L("#####|#....|####.|....#|....#|#...#|.###."),
    6: L("..##.|.#...|#....|####.|#...#|#...#|.###."), 7: L("#####|#...#|....#|...#.|..#..|..#..|..#.."),
    8: L(".###.|#...#|#...#|.###.|#...#|#...#|.###."), 9: L(".###.|#...#|#...#|.####|....#|...#.|.##.."),
    _: L(".....|.....|.....|.....|.....|.....|.....|#####"), " ": L("...|...|...|...|...|...|..."),
    ".": L(".|.|.|.|.|.|#"), "-": L("....|....|....|####|....|....|...."), "?": L(".###.|#...#|....#|...#.|..#..|.....|..#..")
  };
  // ícones: "#" = cor do texto, "v" = verde
  const ICONES = {
    off: L("..###..|.#...#.|#...#.#|#..#..#|#.#...#|.#...#.|..###.."),
    on: L("..vvv..|.vvvvv.|vvvvvvv|vvvvvvv|vvvvvvv|.vvvvv.|..vvv.."),
    seta: L("#...#|.#.#.|..#.."),
    link: L("......#..|.....#.#.|....#...#|...#.#.#.|..#.#.#..|.#.#.#...|#...#....|.#.#.....|..#......"),
    amigos: L(".##...##.|####.####|####.####|.##...##.|.........|#####.###|#####.###"),
    msg: L(".#######.|#.......#|#.#####.#|#.......#|#.###...#|#.......#|.#.#####.|.##......|.#.......")
  };
  const COR_TEXTO = "#e0e0e0";
  function pixels(linhas, cor, alturaMin) {
    const h = Math.max(linhas.length, alturaMin || 0), w = Math.max(...linhas.map((l) => l.length));
    const c = document.createElement("canvas");
    c.width = w; c.height = h; c.className = "bj-px";
    c.style.setProperty("--w", w); c.style.setProperty("--h", h);
    const g = c.getContext("2d");
    linhas.forEach((l, y) => [...l].forEach((ch, x) => {
      if (ch === ".") return;
      g.fillStyle = ch === "v" ? "#5fd35f" : cor;
      g.fillRect(x, y, 1, 1);
    }));
    return c;
  }
  const icone = (nome) => pixels(ICONES[nome], COR_TEXTO);
  function textoPixel(texto, cor = COR_TEXTO) {
    const gl = [...String(texto)].map((ch) => LETRAS[ch] || LETRAS[ch.normalize("NFD")[0]] || LETRAS["?"]);
    const linhas = Array.from({ length: 8 }, () => "");
    gl.forEach((g, i) => {
      const w = g[0].length;
      for (let y = 0; y < 8; y++) linhas[y] += (g[y] || ".".repeat(w)) + (i < gl.length - 1 ? "." : "");
    });
    const c = pixels(linhas, cor, 8);
    c.classList.add("bj-texto");
    c.setAttribute("aria-hidden", "true");
    return c;
  }
  // Tamanho igual ao da interface do jogo (a "GUI scale" automática do Minecraft)
  function atualizarEscala() {
    const tela = document.querySelector("canvas._eaglercraftX_canvas_element");
    const cw = tela && tela.clientWidth ? tela.clientWidth : innerWidth;
    const ch = tela && tela.clientHeight ? tela.clientHeight : innerHeight;
    const r = tela && tela.clientWidth ? tela.width / tela.clientWidth : (devicePixelRatio || 1);
    let g = 1;
    while (cw * r / (g + 1) >= 320 && ch * r / (g + 1) >= 240) g++;
    raiz.style.setProperty("--s", (g / r).toFixed(3));
  }
  addEventListener("resize", atualizarEscala);
  raiz.querySelectorAll("[data-ic]").forEach((el) => el.replaceWith(icone(el.dataset.ic)));
  raiz.querySelectorAll("[data-txt]").forEach((el) => el.replaceWith(textoPixel(el.dataset.txt)));

  const painel = raiz.querySelector(".bj-painel");
  const caixaAviso = raiz.querySelector(".bj-aviso");

  // O jogo escuta teclado e mouse na página inteira: o que acontece na barra não chega nele.
  ["keydown", "keyup", "keypress", "mousedown", "mouseup", "click", "dblclick", "wheel", "contextmenu",
   "pointerdown", "pointerup", "touchstart", "touchend", "touchmove"].forEach((t) =>
    raiz.addEventListener(t, (e) => e.stopPropagation()));

  let conta;                       // undefined = carregando, null = convidado
  let googleAtivo = false, apiOk = true;
  let aberto = null, conversa = null, modoLogin = "entrar";
  let dados = { amigos: [], pedidos: [], enviados: [], naoLidas: 0 };
  let ultimaMsg = 0, timerConversa = null, timerAmigos = null, timerAviso = null;

  function aviso(texto, tipo = "info") {
    caixaAviso.textContent = texto;
    caixaAviso.dataset.tipo = tipo;
    caixaAviso.hidden = false;
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => (caixaAviso.hidden = true), 4000);
  }

  function soltarFoco() {
    const f = document.activeElement;
    if (f && f !== document.body && raiz.contains(f)) f.blur();
  }
  function abrir(qual) {
    aberto = aberto === qual ? null : qual;
    if (!aberto) soltarFoco();
    if (aberto !== "mensagens") conversa = null;
    raiz.querySelectorAll("[data-painel]").forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.painel === aberto)));
    raiz.classList.toggle("bj-ativa", !!aberto);
    painel.hidden = !aberto;
    clearTimeout(timerConversa);
    if (aberto) { render(); if (aberto !== "conta" && conta) atualizarAmigos(); }
  }
  raiz.querySelector(".bj-barra").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-painel]");
    if (b) return abrir(b.dataset.painel);
    if (e.target.closest("[data-link]")) {
      const link = dentroDoSite ? window.top.location.href.split("?")[0] + window.top.location.search : SITE + "play/";
      try { await navigator.clipboard.writeText(link); aviso("Link do jogo copiado. Mande para um amigo!", "ok"); }
      catch (err) { prompt("Copie o link do jogo:", link); }
    }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && aberto) abrir(aberto); }, true);

  // ---------- painéis ----------
  const cabeca = (titulo, sub, voltar) => `
    <header class="bj-topo">
      ${voltar ? `<button type="button" class="bj-icone" data-voltar aria-label="Voltar">${svg("voltar")}</button>` : ""}
      <div><b>${titulo}</b>${sub ? `<small>${sub}</small>` : ""}</div>
      <button type="button" class="bj-icone" data-fechar aria-label="Fechar">${svg("x")}</button>
    </header>`;

  const formLogin = () => `
    <div class="bj-abas" role="tablist">
      <button type="button" role="tab" aria-selected="${modoLogin === "entrar"}" data-modo="entrar">Entrar</button>
      <button type="button" role="tab" aria-selected="${modoLogin === "criar"}" data-modo="criar">Criar conta</button>
    </div>
    <form class="bj-login" data-form-login autocomplete="on">
      ${modoLogin === "criar" ? `<label>Nome de jogador<input name="nome" required minlength="3" maxlength="16" pattern="[A-Za-z0-9_]+" autocomplete="username" spellcheck="false"></label>` : ""}
      <label>${modoLogin === "criar" ? "E-mail" : "E-mail ou nome de jogador"}<input name="login" required ${modoLogin === "criar" ? 'type="email" autocomplete="email"' : 'autocomplete="username"'} spellcheck="false"></label>
      <label>Senha<input name="senha" type="password" required minlength="${modoLogin === "criar" ? 6 : 1}" autocomplete="${modoLogin === "criar" ? "new-password" : "current-password"}"></label>
      <p class="bj-erro" data-erro hidden></p>
      <button type="submit" class="bj-btn bj-verde">${modoLogin === "criar" ? "Criar conta" : "Entrar"}</button>
    </form>
    <div class="bj-ou"><span>ou</span></div>
    <button type="button" class="bj-btn bj-google" data-acao="google">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"/></svg>
      Continuar com Google</button>`;

  const pessoa = (p, botoes, clicavel) => `
    <li class="bj-pessoa${clicavel ? " clicavel" : ""}" ${clicavel ? `data-conversar="${p.id}" tabindex="0"` : ""}>
      <span class="bj-avatar" data-rosto-de="${esc(p.nome)}">${p.online !== undefined ? `<i class="bj-ponto ${p.online ? "on" : ""}"></i>` : ""}</span>
      <span class="bj-pnome">${esc(p.nome)}${p.online ? "<small>online</small>" : ""}</span>
      ${botoes}
    </li>`;

  function pintarRostos() {
    painel.querySelectorAll("[data-rosto-de]").forEach((el) => el.prepend(rosto(el.dataset.rostoDe, el.classList.contains("grande") ? 40 : 22)));
  }

  function render() {
    if (!aberto) return;
    if (!apiOk) {
      painel.innerHTML = `${cabeca("Blocário")}<p class="bj-dica">As contas só funcionam quando o jogo está no site do Blocário (com o servidor ligado).</p>`;
      return;
    }
    if (aberto === "conta") {
      painel.innerHTML = conta
        ? `${cabeca("Sua conta")}
           <div class="bj-perfil"><span class="bj-avatar grande" data-rosto-de="${esc(conta.nome)}"></span>
             <div><b>${esc(conta.nome)}</b><small>${esc(conta.email || "")}${conta.google ? " · Google" : ""}</small></div></div>
           <p class="bj-dica">Use o mesmo nome no jogo (botão <b>Edit Profile</b> no menu) para seus amigos te acharem nos servidores.</p>
           <button type="button" class="bj-item" data-acao="nome">${svg("lapis")}Trocar nome de jogador</button>
           <button type="button" class="bj-item" data-acao="sair">${svg("sair")}Sair da conta</button>`
        : `${cabeca("Perfil offline", "Só neste navegador")}
           <p class="bj-dica">Entre para salvar seus mundos na nuvem, adicionar amigos e trocar mensagens.</p>
           ${formLogin()}`;
      pintarRostos();
      return;
    }
    if (!conta) {
      painel.innerHTML = `${cabeca(aberto === "amigos" ? "Amigos" : "Mensagens", "Você não entrou")}
        <p class="bj-dica">Entre na sua conta do Blocário para usar ${aberto === "amigos" ? "Amigos" : "Mensagens"}.</p>
        ${formLogin()}`;
      return;
    }
    if (aberto === "amigos") {
      const { amigos, pedidos, enviados } = dados;
      painel.innerHTML = `
        ${cabeca("Amigos", `${amigos.filter((a) => a.online).length} online · ${amigos.length} no total`)}
        <form class="bj-linha" data-form-amigo autocomplete="off">
          <input name="nome" placeholder="Nome de jogador" maxlength="16" spellcheck="false" aria-label="Nome do amigo">
          <button type="submit" class="bj-btn bj-verde">Adicionar</button>
        </form>
        <div class="bj-rolagem">
          ${pedidos.length ? `<h4>Pedidos de amizade</h4><ul>${pedidos.map((p) => pessoa(p, `
              <button type="button" class="bj-mini" data-aceitar="${p.id}">Aceitar</button>
              <button type="button" class="bj-icone" data-remover="${p.id}" aria-label="Recusar">${svg("x")}</button>`)).join("")}</ul>` : ""}
          <h4>Seus amigos</h4>
          ${amigos.length ? `<ul>${amigos.map((p) => pessoa(p, `
              <button type="button" class="bj-icone" data-conversar="${p.id}" aria-label="Mandar mensagem para ${esc(p.nome)}">${svg("msg")}</button>
              <button type="button" class="bj-icone" data-remover="${p.id}" data-confirmar="${esc(p.nome)}" aria-label="Desfazer amizade">${svg("lixo")}</button>`)).join("")}</ul>`
            : `<p class="bj-dica">Ninguém ainda. Peça o nome de jogador de um amigo e adicione aqui em cima.</p>`}
          ${enviados.length ? `<h4>Esperando resposta</h4><ul>${enviados.map((p) => pessoa(p, `
              <button type="button" class="bj-icone" data-remover="${p.id}" aria-label="Cancelar pedido">${svg("x")}</button>`)).join("")}</ul>` : ""}
        </div>`;
      pintarRostos();
      return;
    }
    if (!conversa) {
      painel.innerHTML = `
        ${cabeca("Mensagens")}
        <div class="bj-rolagem">
          ${dados.amigos.length ? `<ul>${dados.amigos.map((p) => pessoa(p, p.naoLidas ? `<span class="bj-badge">${p.naoLidas}</span>` : "", true)).join("")}</ul>`
            : `<p class="bj-dica">Adicione amigos para trocar mensagens.</p><button type="button" class="bj-btn bj-verde" data-ir-amigos>Ir para Amigos</button>`}
        </div>`;
      pintarRostos();
      return;
    }
    painel.innerHTML = `
      ${cabeca(esc(conversa.nome), conversa.online ? "online" : "offline", true)}
      <ol class="bj-conversa" data-conversa></ol>
      <form class="bj-linha" data-form-msg autocomplete="off">
        <input name="texto" placeholder="Mensagem…" maxlength="500" aria-label="Mensagem">
        <button type="submit" class="bj-icone" aria-label="Enviar">${svg("enviar")}</button>
      </form>`;
    ultimaMsg = 0;
    puxarConversa();
    setTimeout(() => painel.querySelector("[data-form-msg] input")?.focus(), 30);
  }

  // ---------- cliques no painel ----------
  painel.addEventListener("click", async (e) => {
    const t = e.target;
    if (t.closest("[data-fechar]")) return abrir(aberto);
    if (t.closest("[data-voltar]")) { conversa = null; clearTimeout(timerConversa); return render(); }
    if (t.closest("[data-ir-amigos]")) return abrir("amigos");
    const modo = t.closest("[data-modo]")?.dataset.modo;
    if (modo) { modoLogin = modo; render(); painel.querySelector("input")?.focus(); return; }
    const acao = t.closest("[data-acao]")?.dataset.acao;
    if (acao === "google") {
      if (!googleAtivo) return aviso("O login com Google ainda não foi ligado no servidor (veja LOGIN-GOOGLE.md).", "erro");
      const alvo = dentroDoSite ? window.top : window;
      alvo.location.href = API + "google?volta=" + encodeURIComponent(alvo.location.pathname + alvo.location.search);
      return;
    }
    if (acao === "sair") {
      try { await api("conta", { acao: "sair" }); } catch (err) {}
      definir(null); avisarSite(); aviso("Você saiu da conta.");
      return;
    }
    if (acao === "nome") {
      const novo = prompt("Novo nome de jogador (3 a 16 letras, números ou _):", conta.nome);
      if (!novo) return;
      try { const r = await api("conta", { acao: "nome", nome: novo.trim() }); definir(r.usuario || { ...conta, nome: novo.trim() }); avisarSite(); aviso("Nome trocado!", "ok"); }
      catch (err) { aviso(err.message, "erro"); }
      return;
    }
    const aceitar = t.closest("[data-aceitar]");
    if (aceitar) return acaoAmigo({ acao: "aceitar", id: +aceitar.dataset.aceitar });
    const remover = t.closest("[data-remover]");
    if (remover) {
      if (remover.dataset.confirmar && !confirm(`Desfazer a amizade com ${remover.dataset.confirmar}?`)) return;
      return acaoAmigo({ acao: "remover", id: +remover.dataset.remover });
    }
    const conv = t.closest("[data-conversar]");
    if (conv) {
      conversa = dados.amigos.find((a) => a.id === +conv.dataset.conversar);
      if (aberto !== "mensagens") { aberto = null; abrir("mensagens"); } else render();
    }
  });
  painel.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.matches(".clicavel")) e.target.click(); });

  painel.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    if (f.matches("[data-form-login]")) {
      const erro = f.querySelector("[data-erro]"), botao = f.querySelector("[type=submit]");
      erro.hidden = true; botao.disabled = true;
      try {
        const corpo = modoLogin === "criar"
          ? { acao: "criar", nome: f.nome.value.trim(), email: f.login.value.trim(), senha: f.senha.value }
          : { acao: "entrar", login: f.login.value.trim(), senha: f.senha.value };
        const r = await api("conta", corpo);
        definir(r.usuario); avisarSite();
        aviso(modoLogin === "criar" ? `Conta criada. Bem-vindo, ${r.usuario.nome}!` : `Oi, ${r.usuario.nome}!`, "ok");
      } catch (err) { erro.textContent = err.message; erro.hidden = false; }
      finally { botao.disabled = false; }
      return;
    }
    if (f.matches("[data-form-amigo]")) {
      const nome = f.nome.value.trim();
      if (!nome) return;
      try { const r = await api("amigos", { acao: "pedir", nome }); aviso(r.mensagem, "ok"); f.reset(); await atualizarAmigos(); }
      catch (err) { aviso(err.message, "erro"); }
      return;
    }
    if (f.matches("[data-form-msg]")) {
      const texto = f.texto.value.trim();
      if (!texto || !conversa) return;
      f.texto.value = "";
      try { const r = await api("mensagens", { para: conversa.id, texto }); addMensagens([r.mensagem]); }
      catch (err) { f.texto.value = texto; aviso(err.message, "erro"); }
    }
  });

  async function acaoAmigo(corpo) {
    try { await api("amigos", corpo); await atualizarAmigos(); } catch (err) { aviso(err.message, "erro"); }
  }

  // ---------- dados ----------
  async function atualizarAmigos() {
    clearTimeout(timerAmigos);
    if (!conta) return;
    try {
      dados = await api("amigos");
      const bA = raiz.querySelector("[data-badge-amigos]"), bM = raiz.querySelector("[data-badge-msg]");
      bA.hidden = !dados.pedidos.length; bA.textContent = dados.pedidos.length;
      bM.hidden = !dados.naoLidas; bM.textContent = dados.naoLidas;
      if (conversa) conversa = dados.amigos.find((a) => a.id === conversa.id) || null;
      if (aberto && aberto !== "conta" && !conversa) {
        const digitado = painel.querySelector("input")?.value;
        render();
        if (digitado) painel.querySelector("input").value = digitado;
      }
    } catch (e) {}
    timerAmigos = setTimeout(atualizarAmigos, document.visibilityState === "visible" ? 20000 : 60000);
  }

  const hora = (d) => new Date(d).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  function addMensagens(msgs) {
    const lista = painel.querySelector("[data-conversa]");
    if (!lista) return;
    lista.querySelector(".bj-dica")?.remove();
    for (const m of msgs) {
      if (m.id <= ultimaMsg) continue;
      ultimaMsg = m.id;
      const li = document.createElement("li");
      li.className = m.minha ? "minha" : "";
      li.innerHTML = `<span>${esc(m.texto)}</span><time>${hora(m.criado_em)}</time>`;
      lista.appendChild(li);
    }
    lista.scrollTop = lista.scrollHeight;
  }
  async function puxarConversa() {
    clearTimeout(timerConversa);
    if (!conversa || aberto !== "mensagens") return;
    try {
      const r = await api(`mensagens?com=${conversa.id}&depois=${ultimaMsg}`);
      if (!ultimaMsg && !r.mensagens.length) painel.querySelector("[data-conversa]").innerHTML = `<li class="bj-dica">Diga oi para ${esc(conversa.nome)}!</li>`;
      addMensagens(r.mensagens);
    } catch (e) {}
    timerConversa = setTimeout(puxarConversa, 3000);
  }

  // ---------- conta ----------
  function definir(u) {
    conta = u;
    const nome = u ? u.nome : "Convidado";
    raiz.querySelector("[data-nome]").replaceChildren(textoPixel(nome));
    raiz.querySelector("[data-painel=conta]").setAttribute("aria-label", u ? "Conta: " + nome : "Perfil offline");
    const lugar = raiz.querySelector("[data-rosto]");
    lugar.replaceChildren(rosto(u ? u.nome : "Convidado"));
    raiz.querySelector("[data-estado]").replaceChildren(icone(u ? "on" : "off"));
    raiz.querySelector("[data-estado]").className = u ? "bj-on" : "bj-off";
    raiz.querySelector("[data-painel=conta]").title = u ? "Conta: " + u.nome : "Perfil offline (sem conta)";
    if (!u) { clearTimeout(timerAmigos); raiz.querySelectorAll(".bj-badge").forEach((b) => (b.hidden = true)); dados = { amigos: [], pedidos: [], enviados: [], naoLidas: 0 }; }
    else atualizarAmigos();
    render();
  }
  function carregarConta() {
    return api("conta").then((r) => { googleAtivo = !!r.google; apiOk = true; definir(r.usuario); })
      .catch((e) => { if (e.status === 0 || e.status === 404 || e.status === 405) apiOk = false; definir(null); });
  }
  // a página do site avisa quando você entra/sai por lá
  addEventListener("message", (e) => { if (e.origin === location.origin && e.data && e.data.blocario === "conta-mudou") carregarConta(); });

  // ---------- só aparece no menu principal do jogo ----------
  // O jogo é desenhado num <canvas> e não avisa em que tela está. Então, duas vezes
  // por segundo, olhamos uma cópia pequena da imagem e procuramos o que só o menu
  // principal tem: o logo grande em cima e os textos nos dois cantos de baixo
  // ("Eaglercraft 26.3 ..." à esquerda e "Copyright Mojang AB ..." à direita).
  const amostra = document.createElement("canvas");
  amostra.width = 320; amostra.height = 240;
  const ctxAmostra = amostra.getContext("2d", { willReadFrequently: true });
  function noMenuPrincipal() {
    const tela = document.querySelector("canvas._eaglercraftX_canvas_element");
    if (!tela || !tela.width || document.pointerLockElement) return false;
    const W = 320, H = 240;
    try { ctxAmostra.drawImage(tela, 0, 0, W, H); } catch (e) { return false; }
    const d = ctxAmostra.getImageData(0, 0, W, H).data;
    const parte = (x0, x1, y0, y1, teste) => {
      let n = 0, t = 0;
      for (let y = Math.floor(y0 * H); y < y1 * H; y++)
        for (let x = Math.floor(x0 * W); x < x1 * W; x++) {
          const i = (y * W + x) * 4; t++;
          if (teste(d[i], d[i + 1], d[i + 2])) n++;
        }
      return n / t;
    };
    const cinza = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) < 25 && (r + g + b) / 3 >= 100 && (r + g + b) / 3 <= 235;
    const claro = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) < 30 && r > 170;
    return parte(0, .3, .94, 1, claro) > .05 &&          // texto no canto de baixo, à esquerda
           parte(.6, 1, .94, 1, claro) > .05 &&          // texto no canto de baixo, à direita
           parte(.3, .7, .07, .28, cinza) > .25;         // logo de pedra no alto
  }
  let mostrando = null;
  function verTela() {
    if (document.hidden) return;
    atualizarEscala();
    const ver = simples ? !document.pointerLockElement : noMenuPrincipal();
    if (ver === mostrando) return;
    mostrando = ver;
    raiz.classList.toggle("bj-escondida", !ver);
    if (!ver && aberto) abrir(aberto);
  }
  document.addEventListener("pointerlockchange", verTela);
  // clicou no jogo (fora da barra): fecha o painel aberto
  // e devolve o foco para o jogo: um botão da barra com foco "engolia" o teclado e deixava
  // a barra aberta por cima do jogo (no celular o toque ficava preso nela)
  const tocouNoJogo = (e) => {
    if (raiz.contains(e.target)) return;
    if (aberto) abrir(aberto);
    soltarFoco();
  };
  document.addEventListener("pointerdown", tocouNoJogo, true);
  document.addEventListener("touchstart", tocouNoJogo, { capture: true, passive: true });
  // com um painel aberto (digitando login, conversando) a barra não some
  setInterval(() => {
    // alguns jogos trocam a página inteira quando terminam de carregar: a barra volta
    if (!raiz.isConnected && document.body) document.body.appendChild(raiz);
    if (!aberto) verTela();
  }, 500);

  function montar() {
    raiz.classList.add("bj-escondida");
    document.body.appendChild(raiz);
    verTela();
    carregarConta();
  }
  if (document.body) montar(); else addEventListener("DOMContentLoaded", montar);
})();
