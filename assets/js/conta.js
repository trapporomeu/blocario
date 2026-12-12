// Conta do Blocário: chamadas à API, estado de login, botão do topo e janela de login.
// Expõe window.Blocario = { api, conta, aoMudarConta, abrirLogin, aviso }
(function () {
  const RAIZ = document.documentElement.dataset.raiz || "../";

  async function api(caminho, { metodo = "GET", corpo, sinal } = {}) {
    let r;
    try {
      r = await fetch(RAIZ + "api/" + caminho, {
        method: metodo,
        headers: corpo ? { "Content-Type": "application/json" } : undefined,
        body: corpo ? JSON.stringify(corpo) : undefined,
        credentials: "same-origin",
        signal: sinal
      });
    } catch (e) {
      throw Object.assign(new Error("Sem conexão com o servidor."), { status: 0 });
    }
    let dados = null;
    try { dados = await r.json(); } catch (e) {}
    if (!r.ok) throw Object.assign(new Error((dados && dados.erro) || "Algo deu errado."), { status: r.status });
    return dados;
  }

  // ---------- estado ----------
  let conta = undefined;              // undefined = carregando, null = sem login, {id, nome}
  let apiDisponivel = true;
  const ouvintes = [];
  function definir(u) {
    conta = u;
    renderTopo();
    ouvintes.forEach((f) => { try { f(conta); } catch (e) { console.error(e); } });
  }
  function aoMudarConta(f) { ouvintes.push(f); if (conta !== undefined) f(conta); }

  // ---------- avisos (toast) ----------
  let caixaAvisos;
  function aviso(texto, tipo = "info", ms = 3500) {
    if (!caixaAvisos) {
      caixaAvisos = document.createElement("div");
      caixaAvisos.className = "avisos";
      caixaAvisos.setAttribute("role", "status");
      caixaAvisos.setAttribute("aria-live", "polite");
      document.body.appendChild(caixaAvisos);
    }
    const el = document.createElement("div");
    el.className = "aviso aviso-" + tipo;
    el.textContent = texto;
    caixaAvisos.appendChild(el);
    setTimeout(() => { el.classList.add("saindo"); setTimeout(() => el.remove(), 250); }, ms);
  }

  // ---------- botão do topo ----------
  function renderTopo() {
    document.querySelectorAll("[data-conta-area]").forEach((area) => {
      if (!apiDisponivel) { area.innerHTML = ""; return; }
      if (conta === undefined) { area.innerHTML = ""; return; }
      if (!conta) {
        area.innerHTML = `<button type="button" class="btn btn-verde" data-entrar>Entrar</button>`;
        return;
      }
      const inicial = conta.nome.slice(0, 1).toUpperCase();
      area.innerHTML = `
        <div class="conta-menu">
          <button type="button" class="conta-botao" aria-haspopup="menu" aria-expanded="false">
            <span class="avatar" style="--matiz:${matiz(conta.nome)}">${inicial}</span>
            <span class="conta-nome" translate="no">${esc(conta.nome)}</span>
          </button>
          <div class="conta-lista" role="menu" hidden>
            <p class="conta-ola">Entrou como <b translate="no">${esc(conta.nome)}</b>${conta.email ? `<br><small translate="no">${esc(conta.email)}${conta.google ? " · Google" : ""}</small>` : ""}</p>
            <button type="button" role="menuitem" data-trocar-nome><svg class="i"><use href="#i-user"/></svg> Trocar nome de jogador</button>
            <button type="button" role="menuitem" data-sair><svg class="i"><use href="#i-logout"/></svg> Sair</button>
          </div>
        </div>`;
    });
  }

  document.addEventListener("click", async (e) => {
    if (e.target.closest("[data-entrar]")) { abrirLogin(); return; }
    const botao = e.target.closest(".conta-botao");
    document.querySelectorAll(".conta-lista").forEach((l) => {
      const dono = l.previousElementSibling;
      const abrir = botao === dono && l.hidden;
      l.hidden = !abrir;
      dono.setAttribute("aria-expanded", String(abrir));
    });
    if (e.target.closest("[data-trocar-nome]")) {
      const novo = prompt((window.BlocarioIdioma ? window.BlocarioIdioma.t : (x) => x)("Novo nome de jogador (3 a 16 letras, números ou _):"), conta.nome);
      if (novo && novo.trim() !== conta.nome) {
        try { const r = await api("conta", { metodo: "POST", corpo: { acao: "nome", nome: novo.trim() } }); definir(r.usuario); aviso("Nome trocado!", "ok"); }
        catch (err) { aviso(err.message, "erro", 5000); }
      }
    }
    if (e.target.closest("[data-sair]")) {
      try { await api("conta", { metodo: "POST", corpo: { acao: "sair" } }); } catch (err) {}
      definir(null);
      aviso("Você saiu da conta.");
    }
  });

  // ---------- janela de login ----------
  let dialogo;
  function criarDialogo() {
    dialogo = document.createElement("dialog");
    dialogo.className = "dialogo dialogo-login";
    dialogo.innerHTML = `
      <form class="form-login" novalidate>
        <div class="dialogo-topo">
          <h2 data-titulo>Entrar no Blocário</h2>
          <button type="button" class="botao-icone" data-fechar aria-label="Fechar"><svg class="i"><use href="#i-x"/></svg></button>
        </div>
        <p class="dialogo-sub" data-sub>Salve seus mundos na nuvem e jogue com seus amigos.</p>
        <button type="button" class="btn btn-google btn-cheio" data-google>
          <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>
          Continuar com Google
        </button>
        <div class="ou"><span>ou</span></div>
        <div class="abas" role="tablist">
          <button type="button" role="tab" data-modo="entrar" aria-selected="true">Entrar</button>
          <button type="button" role="tab" data-modo="criar" aria-selected="false">Criar conta</button>
        </div>
        <label class="campo" data-so="criar"><span>Nome de jogador</span>
          <input name="nome" autocomplete="nickname" minlength="3" maxlength="16" pattern="[A-Za-z0-9_]{3,16}" spellcheck="false" autocapitalize="off">
          <small>De 3 a 16 letras, números ou _ — é o nome que aparece para os amigos</small>
        </label>
        <label class="campo"><span data-rotulo-login>E-mail ou nome de jogador</span>
          <input name="login" type="text" autocomplete="username" required spellcheck="false" autocapitalize="off">
        </label>
        <label class="campo"><span>Senha</span>
          <input name="senha" type="password" autocomplete="current-password" minlength="6" required>
        </label>
        <p class="erro-form" data-erro hidden></p>
        <button type="submit" class="btn btn-verde btn-cheio" data-enviar>Entrar</button>
      </form>`;
    document.body.appendChild(dialogo);

    const form = dialogo.querySelector("form");
    let modo = "entrar";
    function trocarModo(m) {
      modo = m;
      dialogo.querySelectorAll("[data-modo]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.modo === m)));
      dialogo.querySelector("[data-titulo]").textContent = m === "criar" ? "Criar conta" : "Entrar no Blocário";
      dialogo.querySelector("[data-enviar]").textContent = m === "criar" ? "Criar conta" : "Entrar";
      form.senha.autocomplete = m === "criar" ? "new-password" : "current-password";
      dialogo.querySelectorAll("[data-so=criar]").forEach((el) => (el.hidden = m !== "criar"));
      dialogo.querySelector("[data-rotulo-login]").textContent = m === "criar" ? "E-mail" : "E-mail ou nome de jogador";
      form.login.type = m === "criar" ? "email" : "text";
      form.login.autocomplete = m === "criar" ? "email" : "username";
      dialogo.querySelector("[data-erro]").hidden = true;
    }
    dialogo.querySelectorAll("[data-modo]").forEach((b) => b.addEventListener("click", () => trocarModo(b.dataset.modo)));
    dialogo.querySelector("[data-fechar]").addEventListener("click", () => dialogo.close());
    dialogo.querySelector("[data-google]").addEventListener("click", entrarComGoogle);
    dialogo.addEventListener("click", (e) => { if (e.target === dialogo) dialogo.close(); });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const erro = dialogo.querySelector("[data-erro]");
      const botao = dialogo.querySelector("[data-enviar]");
      erro.hidden = true;
      botao.disabled = true;
      try {
        const corpo = modo === "criar"
          ? { acao: "criar", nome: form.nome.value.trim(), email: form.login.value.trim(), senha: form.senha.value }
          : { acao: "entrar", login: form.login.value.trim(), senha: form.senha.value };
        const r = await api("conta", { metodo: "POST", corpo });
        form.reset();
        dialogo.close();
        definir(r.usuario);
        aviso(modo === "criar" ? `Conta criada. Bem-vindo, ${r.usuario.nome}!` : `Oi, ${r.usuario.nome}!`, "ok");
      } catch (err) {
        erro.textContent = err.message;
        erro.hidden = false;
      } finally {
        botao.disabled = false;
      }
    });
    dialogo.trocarModo = trocarModo;
  }

  function abrirLogin(opcoes = {}) {
    if (!apiDisponivel) { aviso("Contas indisponíveis: o servidor não respondeu.", "erro"); return; }
    if (!dialogo) criarDialogo();
    dialogo.trocarModo(opcoes.modo || "entrar");
    dialogo.querySelector("[data-sub]").textContent = opcoes.motivo || "Salve seus mundos na nuvem e jogue com seus amigos.";
    dialogo.showModal();
    setTimeout(() => dialogo.querySelector(opcoes.modo === "criar" ? "input[name=nome]" : "input[name=login]").focus(), 30);
  }

  // ---------- Google ----------
  let googleAtivo = false;
  function entrarComGoogle() {
    if (!googleAtivo) { aviso("O login com Google ainda não foi configurado no servidor (veja LOGIN-GOOGLE.md).", "erro", 6000); return; }
    location.href = RAIZ + "api/google?volta=" + encodeURIComponent(location.pathname + location.search);
  }
  // volta do Google: mostra o resultado e limpa o endereço
  (function () {
    const p = new URLSearchParams(location.search);
    const r = p.get("login");
    if (!r) return;
    p.delete("login");
    history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "") + location.hash);
    const textos = {
      "ok": ["Login com Google feito!", "ok"],
      "google-cancelado": ["Login com Google cancelado.", "info"],
      "google-desligado": ["O login com Google ainda não foi configurado.", "erro"],
      "google-erro": ["Não deu para entrar com o Google. Tente de novo.", "erro"]
    };
    const [t, tipo] = textos[r] || textos["google-erro"];
    setTimeout(() => aviso(t, tipo, 4500), 300);
  })();

  // ---------- utilidades ----------
  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function matiz(nome) { let h = 0; for (const c of String(nome).toLowerCase()) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }

  function recarregar() {
    return api("conta").then((r) => { googleAtivo = !!r.google; definir(r.usuario); }).catch(() => definir(null));
  }

  window.Blocario = {
    api, aviso, abrirLogin, aoMudarConta, esc, matiz, entrarComGoogle, recarregar,
    get conta() { return conta; },
    get apiDisponivel() { return apiDisponivel; }
  };

  // carrega a sessão (no site estático sem API, as contas somem sem quebrar nada)
  api("conta").then((r) => { googleAtivo = !!r.google; definir(r.usuario); }).catch((e) => {
    if (e.status === 0 || e.status === 404 || e.status === 405) apiDisponivel = false;
    definir(null);
  });
})();
