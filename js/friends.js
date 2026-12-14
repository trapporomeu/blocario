/* Friends and messages, on our own accounts (api/amigos.js and api/mensagens.js). Loaded on every launcher page by launcher.js.
   You add a friend by their player name; they see a request and accept it. Friends see when you're online and which
   game you're playing (from the play counter, js/plays.js). Friends can send each other messages.
   window.EAG_FRIENDS = {load, add(name), accept(id), remove(id), messages(id, after), send(id, text)} */
(function () {
  if (window.EAG_FRIENDS) return;
  async function api(path, body) {
    if (window.CoalAPI) return window.CoalAPI(path, body);
    const r = await fetch("/api/" + path, {method: body ? "POST" : "GET", credentials: "same-origin",
      headers: body ? {"Content-Type": "application/json"} : undefined, body: body ? JSON.stringify(body) : undefined});
    const d = await r.json().catch(() => null);
    if (!r.ok) throw Object.assign(new Error((d && d.erro) || "Something went wrong."), {status: r.status});
    return d;
  }
  /* "26-4" (our game id) -> "Eaglercraft 26.4", from the version list */
  function gameName(gid) {
    for (const v of window.VERSIONS || []) for (const b of v.builds) if (b.gid === gid) return v.name + (b.label && v.builds.length > 1 ? " (" + b.label + ")" : "");
    return gid;
  }
  const person = (p, kind) => ({uid: String(p.id), name: p.nome, unread: p.naoLidas || 0,
    ...(kind === "friend" ? p.jogando ? {state: "playing", text: "Playing " + gameName(p.jogando)} : p.online ? {state: "online", text: "Online"} : {state: "offline", text: "Offline"} : {})});
  const rank = p => p.state === "playing" ? 0 : p.state === "online" ? 1 : 2;
  async function load() {
    const a = window.EAG_ACCOUNT;
    if (!a || !a.user) return {signedIn: false};
    const d = await api("amigos");
    return {signedIn: true, me: {name: a.user.name},
      friends: d.amigos.map(p => person(p, "friend")).sort((x, y) => rank(x) - rank(y)),
      requests: d.pedidos.map(p => person(p)), sent: d.enviados.map(p => person(p)), unread: d.naoLidas || 0};
  }
  window.EAG_FRIENDS = {
    load,
    add: async name => (await api("amigos", {acao: "pedir", nome: String(name || "").trim()})).mensagem,
    accept: id => api("amigos", {acao: "aceitar", id: Number(id)}),
    remove: id => api("amigos", {acao: "remover", id: Number(id)}),
    messages: async (id, after) => (await api("mensagens?com=" + Number(id) + "&depois=" + (Number(after) || 0))).mensagens,
    send: async (id, text) => (await api("mensagens", {para: Number(id), texto: text})).mensagem,
    gameName
  };
  /* the number on the Friends button in the sidebar: new messages and friend requests */
  async function badge() {
    const el = document.getElementById("frBadge"), a = window.EAG_ACCOUNT;
    if (!el || !a || !a.user || document.hidden) { if (el && a && a.ready && !a.user) el.hidden = true; return; }
    try { const d = await api("amigos"), n = (d.naoLidas || 0) + (d.pedidos || []).length; el.hidden = !n; el.textContent = n > 9 ? "9+" : n; } catch (e) {}
  }
  window.EAG_FRIENDS.badge = badge;
  document.addEventListener("eag-account", badge);
  setInterval(badge, 60000);
})();
