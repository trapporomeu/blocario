/* CoalLauncher cloud world backups: keeps packed worlds (js/worlds.js) in the player's CoalLauncher account
   (api/saves.js, our database). Each backup is one world, sent in parts of 2.5 MB (base64), with its name,
   version and size in "meta". The newest KEEP backups of each world are kept, and up to 60 in all per account.
   window.FCloud = {SCOPE, KEEP, token, list, upload, download, remove}: the same shape the Worlds page expects. */
(function () {
  if (window.FCloud) return;
  const SCOPE = "coal-worlds", KEEP = 3, PART = 2.5 * 1024 * 1024;
  const api = (path, body) => window.CoalAPI ? window.CoalAPI(path, body) : Promise.reject(new Error("Still loading. Try again."));
  const acct = () => window.EAG_ACCOUNT;
  /* no extra permission to ask for: being signed in is enough */
  const token = () => acct() && acct().user ? Promise.resolve("session") : Promise.reject(Object.assign(new Error("Sign in first."), {code: "signed-out"}));
  /* one key per world (its database and folder), kept short for the server's id rules */
  function key(m) {
    let h = 0x811c9dc5; for (const ch of (m.db || "") + "|" + (m.root || "")) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    return "fw-" + h.toString(36);
  }
  const b64 = bytes => { let s = ""; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => { const t = atob(s), out = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) out[i] = t.charCodeAt(i); return out; };

  /* every backup, newest first: [{id, name, folder, label, db, root, at, size, bytes, created, parts}] */
  async function list() {
    await token();
    const d = await api("saves");
    return (d.saves || []).map(s => {
      let m = {}; try { m = JSON.parse(s.meta || "{}"); } catch (e) {}
      return Object.assign(m, {id: s.id, bytes: +s.tamanho || 0, parts: s.partes, created: Date.parse(s.criado_em) || m.at || 0});
    }).sort((a, b) => b.created - a.created);
  }
  /* uploads one packed world ({blob, meta} from FWorlds.pack); onProgress(0..1) */
  async function upload(pk, onProgress) {
    await token();
    const m = pk.meta, bytes = new Uint8Array(await pk.blob.arrayBuffer());
    const meta = JSON.stringify({v: 1, name: m.name, folder: m.folder, label: m.label, db: m.db, root: m.root, version: m.version, at: m.at, played: m.played, site: m.site, size: m.size, count: m.count});
    const parts = Math.max(1, Math.ceil(bytes.length / PART));
    const {id} = await api("saves", {acao: "iniciar", jogo: key(m), tamanho: bytes.length, partes: parts, mundos: 1, meta});
    for (let n = 0; n < parts; n++) {
      await api("saves", {acao: "parte", id, n, dados: b64(bytes.subarray(n * PART, (n + 1) * PART))});
      if (onProgress) onProgress((n + 1) / parts);
    }
    await api("saves", {acao: "concluir", id});
    return id;
  }
  async function download(id, onProgress) {
    await token();
    const b = (await list()).find(x => String(x.id) === String(id));
    if (!b) throw new Error("That backup isn't there any more.");
    const out = [];
    for (let n = 0; n < b.parts; n++) {
      const d = await api("saves?jogo=" + encodeURIComponent(key(b)) + "&id=" + encodeURIComponent(id) + "&parte=" + n);
      out.push(unb64(d.dados));
      if (onProgress) onProgress((n + 1) / b.parts);
    }
    return new Blob(out);
  }
  async function remove(id) { await token(); await api("saves", {acao: "apagar", id}); }
  window.FCloud = {SCOPE, KEEP, token, list, upload, download, remove};
  /* the Worlds page asks this before loading the list by itself */
  const a = window.EAG_ACCOUNT;
  if (a && !a.hasToken) a.hasToken = () => !!(window.EAG_ACCOUNT && window.EAG_ACCOUNT.user);
})();
