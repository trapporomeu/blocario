/* CoalLauncher account: our own accounts (api/conta.js), with Google sign-in (api/google.js) or email + password.
   Loaded by launcher.js on every page. Signed out, everything still works: settings stay in this browser.
   window.EAG_ACCOUNT keeps the shape the launcher pages expect:
     {enabled, ready, user: {uid, name, email, photo, google} | null, result, signIn(), signInRedirect(), signOut(), signOutNow()}
   and every change fires the "eag-account" event. */
const L = window.L;
const acct = window.EAG_ACCOUNT = {ready: false, user: null, enabled: true, signIn() {}, signOut() {}};
const emit = () => document.dispatchEvent(new CustomEvent("eag-account", {detail: acct}));
const esc = v => String(v).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));

/* our API: JSON in and out, the session is a cookie */
async function api(path, body) {
  let r;
  try {
    r = await fetch("/api/" + path, {method: body ? "POST" : "GET", credentials: "same-origin",
      headers: body ? {"Content-Type": "application/json"} : undefined, body: body ? JSON.stringify(body) : undefined});
  } catch (e) { throw Object.assign(new Error("Couldn't reach the server. Check your internet."), {status: 0}); }
  let data = null; try { data = await r.json(); } catch (e) {}
  if (!r.ok) throw Object.assign(new Error((data && data.erro) || "Something went wrong. Try again."), {status: r.status});
  return data;
}
window.CoalAPI = api;

let googleOn = true;
function setUser(u) {
  acct.user = u ? {uid: String(u.id), name: u.nome, email: u.email || "", photo: "", google: !!u.google} : null;
  /* the player name in games follows the account's name (it's checked to be unique), unless one was picked here */
  try {
    if (u && (!localStorage.getItem("eag.name") || localStorage.getItem("eag.name") === "Player")) localStorage.setItem("eag.name", u.nome);
    u ? localStorage.setItem("featherfriends.on", String(u.id)) : localStorage.removeItem("featherfriends.on");
  } catch (e) {}
  if (L && L.state) L.state.name = localStorage.getItem("eag.name") || "Player";
}
async function load() {
  try {
    const d = await api("conta");
    googleOn = d.google !== false;
    setUser(d.usuario);
  } catch (e) { console.warn("[account]", e); acct.error = e.message; }
  acct.ready = true;
  /* back from Google: ?login=ok (or an error) */
  const q = new URLSearchParams(location.search), back = q.get("login");
  if (back) {
    q.delete("login");
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
    const T = {"ok": acct.user ? `Signed in as ${acct.user.name}.` : "Signed in.", "google-cancelado": "Google sign-in was cancelled.",
      "google-desligado": "Google sign-in isn't set up on this server yet.", "google-erro": "Couldn't sign in with Google. Try again."};
    acct.result = {ok: back === "ok", text: T[back] || T["google-erro"]};
    if (L) L.toast((back === "ok" ? "✓ " : "✗ ") + acct.result.text);
  }
  if (L) L.renderUser();
  emit();
}

/* the sign-in window: Google, or a name/email and password; also makes new accounts */
acct.signIn = (mode) => {
  document.querySelector(".confirm")?.remove();
  let make = mode === "create";
  document.body.insertAdjacentHTML("beforeend", `
    <div class="confirm signin" role="dialog" aria-modal="true" aria-labelledby="siT">
      <form class="cbox" novalidate>
        <h2 id="siT"></h2>
        <p class="sisub"></p>
        <button class="btn ghost sigoogle" type="button" data-g><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.4-.2-2H12v3.9h6c-.1 1-.8 2.5-2.2 3.5v2.8h3.6c2.1-1.9 3.2-4.8 3.2-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.4-2.7l-3.6-2.8c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2v2.9C3.8 20.5 7.6 23 12 23z"/><path fill="#FBBC05" d="M5.7 14c-.2-.7-.4-1.3-.4-2s.1-1.4.4-2V7.1H2C1.3 8.6.9 10.2.9 12s.4 3.4 1.1 4.9L5.7 14z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2C17.5 2.1 15 1 12 1 7.6 1 3.8 3.5 2 7.1L5.7 10c.9-2.6 3.4-4.6 6.3-4.6z"/></svg>Continue with Google</button>
        <div class="sior"><span>or</span></div>
        <div class="field sinew"><label for="siName">Player name</label><input id="siName" autocomplete="username" maxlength="16" spellcheck="false"><p>3 to 16 letters, numbers or _. Other players see it.</p></div>
        <div class="field"><label for="siLogin"></label><input id="siLogin" autocomplete="email" maxlength="254" spellcheck="false"></div>
        <div class="field"><label for="siPass">Password</label><input id="siPass" type="password" maxlength="200"></div>
        <p class="simsg" role="alert" hidden></p>
        <div class="cbtns"><button class="btn ghost sm" type="button" data-c>Cancel</button><button class="btn play sm" type="submit" data-go></button></div>
        <p class="siswap"><span></span> <button type="button" data-swap></button></p>
      </form>
    </div>`);
  const box = document.querySelector(".signin"), form = box.querySelector("form"), $ = s => box.querySelector(s), prev = document.activeElement;
  const msg = t => { $(".simsg").hidden = !t; $(".simsg").textContent = t || ""; };
  const paint = () => {
    $("#siT").textContent = make ? "Create your account" : "Sign in";
    $(".sisub").textContent = make ? "One account for friends, world backups, servers and your settings." : "Sign in to add friends, back up worlds and vote for servers.";
    $(".sinew").hidden = !make;
    $("label[for=siLogin]").textContent = make ? "Email" : "Email or player name";
    $("#siLogin").type = make ? "email" : "text";
    $("#siPass").autocomplete = make ? "new-password" : "current-password";
    $("[data-go]").textContent = make ? "Create account" : "Sign in";
    $(".siswap span").textContent = make ? "Already have an account?" : "New here?";
    $("[data-swap]").textContent = make ? "Sign in" : "Create an account";
    msg("");
  };
  paint();
  const close = () => { box.remove(); document.removeEventListener("keydown", key); if (prev && prev.focus) prev.focus(); };
  const key = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", key);
  box.addEventListener("click", e => {
    if (e.target === box || e.target.closest("[data-c]")) close();
    else if (e.target.closest("[data-swap]")) { make = !make; paint(); (make ? $("#siName") : $("#siLogin")).focus(); }
    else if (e.target.closest("[data-g]")) acct.signInRedirect();
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const go = $("[data-go]"); go.disabled = true; msg("");
    try {
      const d = make
        ? await api("conta", {acao: "criar", nome: $("#siName").value.trim(), email: $("#siLogin").value.trim(), senha: $("#siPass").value})
        : await api("conta", {acao: "entrar", login: $("#siLogin").value.trim(), senha: $("#siPass").value});
      setUser(d.usuario);
      acct.result = {ok: true, text: make ? `Account created. Welcome, ${acct.user.name}!` : `Signed in as ${acct.user.name}.`};
      close();
      if (L) { L.toast("✓ " + acct.result.text); L.renderUser(); }
      emit();
    } catch (err) { msg(err.message); go.disabled = false; }
  });
  (make ? $("#siName") : $("[data-g]")).focus();
};
acct.signInRedirect = () => {
  if (!googleOn) { if (L) L.toast("Google sign-in isn't set up on this server yet."); return; }
  location.href = "/api/google?volta=" + encodeURIComponent(location.pathname + location.search);
};
/* asks first, in a small popup in the launcher's style */
acct.signOut = () => new Promise(done => {
  document.querySelector(".confirm")?.remove();
  document.body.insertAdjacentHTML("beforeend", `
    <div class="confirm" role="alertdialog" aria-modal="true" aria-labelledby="cfT" aria-describedby="cfD">
      <div class="cbox">
        <h2 id="cfT">Sign out?</h2>
        <p id="cfD">Your friends, world backups and servers stay in your account and come back when you sign in again.</p>
        <div class="cbtns"><button class="btn ghost sm" type="button" data-c="no">Cancel</button><button class="btn danger sm" type="button" data-c="yes">Sign out</button></div>
      </div>
    </div>`);
  const box = document.querySelector(".confirm"), prev = document.activeElement;
  const close = yes => { box.remove(); document.removeEventListener("keydown", key); if (prev && prev.focus) prev.focus(); done(yes ? acct.signOutNow() : undefined); };
  const key = e => { if (e.key === "Escape") close(false); };
  document.addEventListener("keydown", key);
  box.addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (b) close(b.dataset.c === "yes"); else if (e.target === box) close(false); });
  box.querySelector('[data-c="no"]').focus();
});
acct.signOutNow = async () => {
  try { await api("conta", {acao: "sair"}); } catch (e) {}
  /* the player name came from the account: back to the default, so the next person doesn't play as them */
  try { if (acct.user && localStorage.getItem("eag.name") === acct.user.name) localStorage.removeItem("eag.name"); } catch (e) {}
  setUser(null);
  location.reload();
};
/* change the account's player name (Settings > Profile); throws with a readable message */
acct.hasToken = () => !!acct.user;
acct.dropToken = () => {};
acct.rename = async name => { const d = await api("conta", {acao: "nome", nome: name}); setUser(d.usuario); if (L) L.renderUser(); emit(); return acct.user; };

load();
