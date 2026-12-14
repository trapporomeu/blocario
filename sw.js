/* CoalLauncher app (service worker). Registered by js/launcher.js; with manifest.webmanifest it makes the
   launcher installable ("Install app" in the top bar), so it opens in its own window.
   - Launcher pages, styles and scripts: from the network when online (so updates show straight away),
     from the saved copy when offline.
   - Games (games/... and clients/...): saved the first time they're played, then started from the saved copy,
     so a version you've played works without the internet. A quick check (ETag) fetches a new copy when a game is updated.
   - /api/... (accounts, friends, servers...) always goes to the network and is never saved.
   Bump VERSION to drop the saved launcher files (saved games are kept). */
const VERSION = "3";
const SHELL = "coal-shell-v" + VERSION, GAMES = "coal-games-v1";
const CORE = ["./", "versions", "installations", "client", "play", "launch", "discover", "settings", "about",
  "stats", "friends", "skins", "worlds", "servers", "open-worlds", "manifest.webmanifest",
  "css/launcher.css", "css/extras.css", "js/i18n-strings.js?v=1", "js/i18n.js?v=1", "js/clients.js", "js/launcher.js", "js/dropdown.js", "js/client-sizes.js", "js/gameload.js", "js/offline.js", "js/servers.js",
  "js/topservers.js", "js/servers-page.js", "js/hylex.js", "js/plays.js", "js/friends.js", "js/skins.js", "js/gamesettings.js", "js/worlds.js", "js/worlds-cloud.js",
  "js/extras.js", "js/account.js", "data/servers.json", "data/hylex-mods.json",
  "fonts/outfit-latin.woff2", "fonts/silkscreen-400.woff2", "fonts/silkscreen-700.woff2",
  "images/logo.png", "images/favicon.png", "images/pill-icon.png", "images/coal-hero.svg", "images/home-bg.png", "images/bg/classic-soft.jpg",
  "images/app/icon-192.png", "images/app/icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("coal-shell-") && k !== SHELL).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const scope = new URL(self.registration.scope);
const inScope = u => u.origin === scope.origin && u.pathname.startsWith(scope.pathname);
const rel = u => u.pathname.slice(scope.pathname.length);

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  if (!inScope(url)) return;
  const path = rel(url);
  if (path.startsWith("api/")) return;
  /* a game page: games/lista/x, games/26.4/, clients/x/ (links have no ".html") */
  const area = path.startsWith("games/") || path.startsWith("clients/");
  if (area && /(\/|\.html|\/[^./]+)$/.test(url.pathname)) e.respondWith(game(req, req.url));
  else if (area) return;
  else e.respondWith(shell(req));
});

/* launcher files: network first, saved copy when offline */
async function shell(req){
  const c = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok && res.type === "basic") c.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = await c.match(req) || await c.match(req, {ignoreSearch: true});
    if (hit) return hit;
    if (req.mode === "navigate") return (await c.match("./")) || Response.error();
    return Response.error();
  }
}

/* games: saved copy first; the first play saves it */
const checked = new Set();
async function game(req, from){
  const c = await caches.open(GAMES), key = req.url.split("?")[0];
  const hit = await c.match(key);
  if (hit){
    /* once per session, ask the server whether the game changed (a 304 costs nothing); a new copy is used next time */
    if (!checked.has(key) && self.navigator.onLine !== false){
      checked.add(key);
      const tag = hit.headers.get("ETag");
      if (tag) fetch(from.split("?")[0], {headers: {"If-None-Match": tag}, cache: "no-store", mode: "cors"})
        .then(r => r.status === 200 ? save(c, key, r) : null).catch(() => {});
    }
    return hit;
  }
  try {
    const res = await fetch(from === req.url ? req : from, from === req.url ? undefined : {mode: "cors"});
    if (!res.ok) return res;
    const copy = res.clone();
    save(c, key, copy).catch(() => {});
    return from === req.url ? res : rewrap(res);
  } catch (err) {
    if (req.mode === "navigate" || req.destination === "iframe") return notSaved();
    return Response.error();
  }
}
/* a copy with only the headers worth keeping */
function rewrap(res){
  const h = new Headers();
  for (const k of ["Content-Type", "ETag", "Last-Modified"]) if (res.headers.get(k)) h.set(k, res.headers.get(k));
  return new Response(res.body, {status: res.status, statusText: res.statusText, headers: h});
}
async function save(c, key, res){
  if (res.status !== 200) return;
  await c.put(key, rewrap(res));
}
function notSaved(){
  return new Response(`<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Not saved yet</title><body style="margin:0;height:100vh;display:grid;place-items:center;background:#1b1816;color:#faf5f1;font:16px system-ui,sans-serif;text-align:center">
<div style="max-width:420px;padding:24px"><h1 style="font-size:22px;margin:0 0 10px">This version isn't saved yet</h1>
<p style="color:#c9c3bd;margin:0">You're offline. Play it once while you're online and it's saved on this device, so it works without the internet next time.</p></div>`,
    {status: 200, headers: {"Content-Type": "text/html; charset=utf-8"}});
}
