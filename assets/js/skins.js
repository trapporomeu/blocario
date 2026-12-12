// Página de skins: galeria, visor 3D, baixar PNG, skin de jogador e PNG próprio.
(function () {
  const $ = (s) => document.querySelector(s);
  const S = window.BlocarioSkins;
  const visor = window.BlocarioVisor3D($("#visor"));
  const grade = $("#grade");

  const fatia = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const arquivoDe = (nome) => "blocario-" + fatia(nome).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".png";

  // todas as skins da galeria (geradas uma vez)
  const skins = S.lista.map((r) => ({ nome: r.nome, origem: "Skin do Blocário", canvas: S.gerar(r) }));
  let atual = null;

  function selecionar(s) {
    atual = s;
    visor.mostrar(s.canvas);
    $("#visor-nome").textContent = s.nome;
    $("#visor-origem").textContent = s.origem;
    grade.querySelectorAll(".skin").forEach((li) => li.toggleAttribute("aria-current", li._skin === s));
  }

  function render() {
    const termo = fatia($("#busca").value.trim());
    grade.innerHTML = "";
    const lista = skins.filter((s) => !termo || fatia(s.nome).includes(termo));
    for (const s of lista) {
      const li = document.createElement("li");
      li.className = "skin";
      li._skin = s;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "skin-botao";
      b.setAttribute("aria-label", "Ver " + s.nome);
      const c = document.createElement("canvas");
      c.width = 64; c.height = 128;
      S.frente(s.canvas, c);
      b.append(c);
      const nome = document.createElement("span");
      nome.className = "skin-nome";
      nome.textContent = s.nome;
      const baixar = document.createElement("button");
      baixar.type = "button";
      baixar.className = "skin-baixar";
      baixar.title = "Baixar PNG";
      baixar.setAttribute("aria-label", "Baixar PNG de " + s.nome);
      baixar.innerHTML = '<svg class="i"><use href="#i-download"/></svg>';
      const rod = document.createElement("div");
      rod.className = "skin-rodape";
      rod.append(nome, baixar);
      li.append(b, rod);
      if (s === atual) li.setAttribute("aria-current", "");
      grade.append(li);
    }
    $("#vazio").hidden = lista.length > 0;
  }

  function baixar(s) {
    s.canvas.toBlob((blob) => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = s.arquivo || arquivoDe(s.nome);
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, "image/png");
  }

  // skins de fora entram no topo da lista (só neste navegador, nada é enviado)
  function adicionar(img, nome, origem, arquivo) {
    const w = img.naturalWidth, h = img.naturalHeight;
    if (w !== 64 || (h !== 64 && h !== 32)) throw new Error("A skin precisa ter 64×64 ou 64×32 pixels.");
    const s = { nome, origem, arquivo, canvas: S.normalizar(img) };
    const i = skins.findIndex((x) => x.nome === nome && x.origem === origem);
    if (i >= 0) skins.splice(i, 1);
    skins.unshift(s);
    $("#busca").value = "";
    render();
    selecionar(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const avisar = (txt, tipo) => window.Blocario && window.Blocario.aviso ? window.Blocario.aviso(txt, tipo) : alert(txt);

  // ---------- eventos ----------
  grade.addEventListener("click", (e) => {
    const li = e.target.closest(".skin");
    if (!li) return;
    if (e.target.closest(".skin-baixar")) baixar(li._skin);
    else selecionar(li._skin);
  });
  $("#baixar").addEventListener("click", () => atual && baixar(atual));
  $("#busca").addEventListener("input", render);

  $("#b-girar").addEventListener("click", (e) => {
    const sim = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(sim));
    visor.girar(sim);
  });
  $("#visor").addEventListener("pointerdown", () => $("#b-girar").setAttribute("aria-pressed", "false"));
  $("#b-andar").addEventListener("click", (e) => {
    const sim = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(sim));
    visor.andar(sim);
  });

  $("#arquivo").addEventListener("change", (e) => {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      try { adicionar(img, f.name.replace(/\.png$/i, ""), "Seu arquivo", f.name); }
      catch (err) { avisar(err.message, "erro"); }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => { avisar("Não consegui abrir esse arquivo.", "erro"); URL.revokeObjectURL(url); };
    img.src = url;
  });

  // skin de um jogador do Minecraft original, pelo nome (serviço público minotar.net)
  $("#form-jogador").addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = $("#jogador").value.trim();
    if (!/^[A-Za-z0-9_]{1,16}$/.test(nome)) { avisar("Digite um nome de jogador válido (letras, números e _).", "erro"); return; }
    const botao = e.submitter || e.target.querySelector("button");
    botao.disabled = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      botao.disabled = false;
      try { adicionar(img, nome, "Skin do jogador " + nome, nome + ".png"); $("#jogador").value = ""; }
      catch (err) { avisar(err.message, "erro"); }
    };
    img.onerror = () => { botao.disabled = false; avisar("Não encontrei a skin de " + nome + ".", "erro"); };
    img.src = "https://minotar.net/skin/" + encodeURIComponent(nome);
  });

  // ---------- menu do celular e tema (igual às outras páginas) ----------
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

  render();
  selecionar(skins[0]);
})();
