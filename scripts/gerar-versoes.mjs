// Generates js/clients.js (the launcher's version list) and js/client-sizes.js.
// The base is FeatherLauncher's own list (scripts/fonte/feather-clients.js, unchanged), with its game files
// hosted here in clients/ (scripts/fonte/feather-arquivos.json says where each one went). Our own games
// (games/jogos.js and games/lista.js, made by "npm run lista") are added on top:
//   - a game of a version Feather already has joins that version's card as another build;
//   - any other game gets a card of its own.
// Links have no ".html" (vercel.json has cleanUrls), and a game in its own folder is linked as the folder ("clients/x/").
// Run after adding or removing a game:  npm run versoes   ("npm run lista" runs it too)
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";

const rodar = (arquivo) => { const window = {}; new Function("window", readFileSync(arquivo, "utf8"))(window); return window; };
const F = rodar("scripts/fonte/feather-clients.js");
const FS = rodar("scripts/fonte/feather-client-sizes.js");
const ARQ = JSON.parse(readFileSync("scripts/fonte/feather-arquivos.json", "utf8"));   // Feather link -> our copy
const jogos = [...(rodar("games/jogos.js").BLOCARIO_JOGOS || []), ...(rodar("games/lista.js").BLOCARIO_JOGOS || [])];

/* "clients/x/index.html" -> "clients/x/", "games/lista/a b.html" -> "games/lista/a%20b" */
const limpo = (p) => encodeURI((p = decodeURI(p)).endsWith("/index.html") ? p.slice(0, -10) : p.replace(/\.html$/, ""));
/* the file a link opens, for its size */
const arquivo = (link) => { const p = decodeURI(link); return p.endsWith("/") ? p + "index.html" : p + ".html"; };

/* ---------- Feather's versions, with their files here ---------- */
const novoLink = {};   // Feather's link -> ours (for CLIENT_FILES / CLIENT_JOIN)
const versoes = F.VERSIONS.map((v) => ({ ...v, builds: (v.builds || []).map((b) => {
  if (!b.local || !ARQ[b.local]) return { ...b };
  const local = limpo(ARQ[b.local]);
  novoLink[b.local] = local;
  return { ...b, local };
}) }));
const porId = new Map(versoes.map((v) => [v.id, v]));
/* WASM or JS, for a build that has no label (Feather leaves it out when a card has one build) */
const tecDe = (texto, id) => /wasm/i.test(texto) || /^26[.-]/.test(id || "") ? "WASM" : "JS";
/* "c0.0.12a_03" and "0.0.12a_3" are the same version: compare the numbers, without leading zeros */
const chaveVer = (s) => (String(s).match(/\d+/g) || []).map(Number).filter((n, i, a) => n || a.slice(0, i + 1).some(Boolean)).join(".");

/* ---------- our games ---------- */
const CENAS = {
  campo:     { sky: "#7ec8f0", sky2: "#2a6fb0", grass: "#5fa83a", dirt: "#7a4a2c", stone: "#77777f", leaf: "#3f7a2a", sun: "#fff3c4" },
  neve:      { sky: "#bfe0f5", sky2: "#4a7fae", grass: "#eef4f8", dirt: "#7a5a44", stone: "#8a8f99", leaf: "#2f5f3a", sun: "#ffffff" },
  nether:    { sky: "#e8603c", sky2: "#3a0f0f", grass: "#8a2a2a", dirt: "#5a1a1a", stone: "#4a2a2a", leaf: "#c0442a", sun: "#ffcf6a" },
  oceano:    { sky: "#6fd0e8", sky2: "#1c4f8a", grass: "#3fa86a", dirt: "#c2b280", stone: "#5a7a8a", leaf: "#2f7a4a", sun: "#fff6d0" },
  deserto:   { sky: "#f5c77a", sky2: "#b0602a", grass: "#e0c080", dirt: "#c89a5a", stone: "#a07a50", leaf: "#6a8a3a", sun: "#fff2b0" },
  caverna:   { sky: "#4a4a5a", sky2: "#101018", grass: "#5a5a66", dirt: "#3a3a44", stone: "#2a2a33", leaf: "#3a6a4a", sun: "#9ad0ff" },
  cerejeira: { sky: "#f8b8d0", sky2: "#7a3a6a", grass: "#7ab84a", dirt: "#7a4a3a", stone: "#8a7a88", leaf: "#f08ab0", sun: "#fff0f6" },
  fim:       { sky: "#3a2a5a", sky2: "#08060f", grass: "#d8d49a", dirt: "#b8b47a", stone: "#4a3a6a", leaf: "#7a4ab0", sun: "#e8d8ff" },
  floresta:  { sky: "#8ad0a0", sky2: "#1f5a3a", grass: "#3f8a2a", dirt: "#6a4228", stone: "#6a6f6a", leaf: "#2a5f20", sun: "#f4ffd8" },
  pantano:   { sky: "#9ab08a", sky2: "#2a3a2a", grass: "#4a6a3a", dirt: "#4a3a2a", stone: "#5a5f55", leaf: "#3a5a2a", sun: "#e8f0c0" }
};
const DESC = {
  "Wispcraft": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "Pré-Classic": "One of the very first Minecraft test builds (2009): just place and break blocks.",
  "Classic": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "Indev": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "Alpha": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "Beta": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "Cliente": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "Especial": "Something different in the blocky style: try it out."
};
const EDICAO = { "Cliente": "modded", "Wispcraft": "wispcraft", "Especial": "special" };
const CAPAS = { "1.17": "1-16-5", "1.11.2": "1-12-2", "1.7": "1-8-8" };

/* which Feather card one of our games joins, and its "ver" there (for cards that hold several game versions) */
function alvo(titulo) {
  let m;
  const direto = { "Indev": ["indev", "Original"], "Alpha 1.2.6": ["a1.2.6"], "Beta 1.7.3": ["b1.7.3"], "Beta 1.3": ["b1.3"],
    "Beta 1.8.1": ["b1.8.1"], "Beta 1.6.4": ["b1.6.4"], "Beta 1.1": ["b1.1"], "Beta 1.0.2": ["b1.0.2"], "Beta 1.9 Pre-release 5": ["b1.9"],
    "Tuff Client": ["tuff", "1.12.2"], "Aero Client": ["aero", "1.12.2"], "Eclipse Client": ["eclipse", "1.8.8"],
    "Huzzium Client": ["huzzium", "1.8.8"], "Myven Client": ["myven", "1.8.8"], "Precision": ["precision", "1.8.8"],
    "Eaglet": ["eaglet", "1.8.8"], "EB Client Nextgen CU4": ["eb", "1.8.8"], "PixelClient 1.8.8": ["pixel", "1.8.8"] };
  if (direto[titulo]) return direto[titulo];
  if (/^\d+\.\d+(\.\d+)?$/.test(titulo) && porId.has(titulo)) return [titulo];
  if ((m = titulo.match(/^Classic (.+)$/))) return ["classic", "c" + m[1]];
  if ((m = titulo.match(/^Indev (\d+)/))) return ["indev", m[1]];
  if ((m = titulo.match(/^Alpha (1\.0\..+)$/))) return ["alpha-1.0", "a" + m[1]];
  if ((m = titulo.match(/^(rd-\d+)$/))) return ["pre-classic", m[1]];
  return null;
}

const TEC = /\s*\((JS|WASM|WASM-GC)\)(?:\s(\d+))?$/;
const grupos = new Map();
for (const j of jogos) {
  const m = j.nome.match(TEC) || [];
  const tec = m[1] || "";
  const nome = j.nome.replace(TEC, "").replace(/\(texturas normais\)/, "(normal textures)");
  if (!grupos.has(nome)) grupos.set(nome, []);
  grupos.get(nome).push({ j, tec });
}
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ordemTec = (t) => ["WASM-GC", "WASM", "JS", ""].indexOf(t);
/* a label not used yet on this card (and this ver): "WASM", then "WASM 2", "WASM 3"... */
const rotulo = (v, ver, base) => {
  const usados = new Set(v.builds.filter((b) => (b.ver || "") === (ver || "")).map((b) => b.label));
  if (!usados.has(base)) return base;
  for (let n = 2; ; n++) if (!usados.has(`${base} ${n}`)) return `${base} ${n}`;
};
const nossa = ({ j, tec }) => ({ local: limpo(j.pasta + (j.arquivo || "index.html")), tec,
  gid: j.id, ...(j.nuvem ? { nuvem: j.nuvem } : {}) });

let semente = 200, juntados = 0, proprios = 0;
const extras = [];
for (const [nome, lista] of grupos) {
  lista.sort((a, b) => ordemTec(a.tec) - ordemTec(b.tec));
  const titulo = nome.replace(/^Eaglercraft (?=\S)/, "") || nome;
  const a = alvo(titulo), v = a && porId.get(a[0]);
  if (v) {
    // joins Feather's card; WASM-GC counts as WASM for the launcher's WASM/JS choice
    let ver = a[1] !== undefined ? a[1] : (v.builds.some((b) => b.ver) ? v.builds[0].ver : undefined);
    if (ver !== undefined) { const igual = v.builds.find((b) => b.ver && chaveVer(b.ver) === chaveVer(ver)); if (igual) ver = igual.ver; }
    // Feather's builds with no label get one first, so ours can be told apart
    for (const b of v.builds) if (!b.label && b.local) b.label = tecDe(b.local, v.id);
    for (const g of lista) {
      const n = nossa(g);
      const base = g.tec ? (g.tec.startsWith("WASM") ? "WASM" : "JS") : tecDe(g.j.id + " " + (g.j.arquivo || "") + " " + g.j.nome, g.j.id);
      v.builds.push({ ...(ver !== undefined ? { ver } : {}), label: rotulo(v, ver, base), play: "", local: n.local, dl: "", gid: n.gid, ...(n.nuvem ? { nuvem: n.nuvem } : {}) });
      juntados++;
    }
    continue;
  }
  // a card of its own
  const j0 = lista[0].j, selo = j0.tipo || j0.selo;
  const versao = (nome.match(/\d+\.\d+(?:\.\d+)?/) || [])[0];
  const desc = DESC[selo] || (versao ? `Minecraft Java ${versao}, playable right in your browser.` : "Playable right in your browser.");
  const doisWasm = lista.filter((g) => g.tec.startsWith("WASM")).length > 1;
  const card = { id: "c-" + slug(nome), title: titulo, name: nome, group: selo === "Cliente" ? "modded" : "vanilla",
    ...(EDICAO[selo] ? { edition: EDICAO[selo] } : {}),
    ...(CAPAS[titulo] ? { image: `images/${CAPAS[titulo]}.webp` } : {}),
    _pop: Math.max(...lista.map((g) => g.j.popularidade || 0)),
    desc, scene: { ...(CENAS[j0.bioma] || CENAS.campo), seed: semente++ }, builds: [] };
  for (const g of lista) {
    const n = nossa(g);
    const base = lista.length === 1 ? "" : g.tec.startsWith("WASM") ? (doisWasm ? g.tec : "WASM") : g.tec || "JS";
    card.builds.push({ label: base ? rotulo(card, undefined, base) : "", play: "", local: n.local, dl: "", gid: n.gid, ...(n.nuvem ? { nuvem: n.nuvem } : {}) });
    proprios++;
  }
  extras.push(card);
}
// our own cards go after Feather's, most played first
extras.sort((a, b) => b._pop - a._pop || a.name.localeCompare(b.name, "en", { numeric: true }));
let pop = Math.max(0, ...versoes.map((v) => v.pop || 0));
for (const c of extras) { c.pop = ++pop; delete c._pop; versoes.push(c); }

const cabeca = `/* ============================================================
   VERSION LIST, made by scripts/gerar-versoes.mjs. Don't edit by hand.
   FeatherLauncher's list (scripts/fonte/feather-clients.js) with its games hosted here in clients/,
   plus our own games (games/, "npm run lista"). Fields are FeatherLauncher's (see that file);
   our builds also have gid (our game id: cloud backups and play stats) and nuvem (which browser databases hold the worlds).
   ============================================================ */
window.GROUPS = ${JSON.stringify(F.GROUPS)};
window.EDITIONS = ${JSON.stringify([{ id: "all", name: "All" }, ...F.EDITIONS,
  { id: "wispcraft", name: "Wispcraft", heading: "Wispcraft builds", intro: "These builds connect to regular Java Edition servers through a proxy. Signing in with a Microsoft account happens inside the game." },
  { id: "special", name: "Special", heading: "Something different", intro: "Games in the blocky style that aren't a regular Minecraft version." }], null, 1)};
window.L_isoHref = ${F.L_isoHref.toString()};
window.VERSIONS = `;
writeFileSync("js/clients.js", cabeca + JSON.stringify(versoes, null, 1) + ";\n");

/* sizes (loading screen), file lists (offline downloads) and join support, with our links */
const tamanhos = {};
const original = Object.fromEntries(Object.entries(novoLink).map(([de, para]) => [para, de]));
for (const v of versoes) for (const b of v.builds) {
  if (!b.local || /^https?:/.test(b.local)) continue;
  // Feather's own number when it has one (for games split into several files it is the whole download)
  const doFeather = (FS.CLIENT_SIZES || {})[original[b.local]];
  try { tamanhos[b.local] = doFeather || statSync(arquivo(b.local)).size; } catch (e) { console.warn("missing file:", b.local); }
}
const troca = (obj) => Object.fromEntries(Object.entries(obj || {}).map(([k, x]) => [novoLink[k] || k, x]));
const join = Array.isArray(FS.CLIENT_JOIN) ? FS.CLIENT_JOIN.map((k) => novoLink[k] || k) : troca(FS.CLIENT_JOIN);
writeFileSync("js/client-sizes.js", "/* Made by scripts/gerar-versoes.mjs: sizes for the loading screen, file lists for offline downloads, pages that can join a server. */\n" +
  "window.CLIENT_SIZES = " + JSON.stringify(tamanhos, null, 1) + ";\n" +
  "window.CLIENT_FILES = " + JSON.stringify(troca(FS.CLIENT_FILES), null, 1) + ";\n" +
  "window.CLIENT_JOIN = " + JSON.stringify(join, null, 1) + ";\n");

const builds = versoes.reduce((n, v) => n + v.builds.length, 0);
console.log(`${versoes.length} versions, ${builds} builds (${juntados} of ours joined Feather's cards, ${proprios} on cards of their own)`);
const porEd = {};
for (const v of versoes) porEd[v.edition || "java"] = (porEd[v.edition || "java"] || 0) + 1;
console.log(porEd, "on Installations only:", versoes.filter((v) => v.catalog).length);
