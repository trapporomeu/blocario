// Generates js/clients.js (the launcher's version list) and js/client-sizes.js from our games:
//   games/jogos.js  (games with their own folder, e.g. 26.4)
//   games/lista.js  (single-file games in games/lista/, made by "npm run lista")
// The JS / WASM / WASM-GC builds of the same game become one card with a build switch.
// Run after adding or removing a game:  npm run versoes   ("npm run lista" runs it too)
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";

const carregar = (arquivo) => {
  const window = {};
  new Function("window", readFileSync(arquivo, "utf8"))(window);
  return window.BLOCARIO_JOGOS || [];
};
const jogos = [...carregar("games/jogos.js"), ...carregar("games/lista.js")];

// background art colours per biome (the pixel landscape drawn behind cards without a picture)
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

// English description per group (selo from scripts/gerar-lista.mjs)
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
const ESPECIAIS = {
  "26-4": "The newest Eaglercraft update, with the latest blocks, mobs and biomes, right in your browser. Use a recent Chrome, Edge or Firefox.",
  "26-3": "The previous big Eaglercraft update, with recent blocks, mobs and biomes on top of the classics."
};
// which list (edition dropdown on the Versions page) each group goes to
const EDICAO = { "Cliente": "modded", "Wispcraft": "wispcraft", "Especial": "special" };

// cover pictures we have (images/), by the version's short title
const CAPAS = {
  "26.4": "26-4", "26.3": "26-3", "26.2": "26-2", "1.21.11": "1-21-11", "1.20.6": "1-20-6", "1.19.4": "1-19-4",
  "1.16.5": "1-16-5", "1.15.2": "1-15-2", "1.14.4": "1-14-4", "1.12.2": "1-12-2", "1.8.8": "1-8-8", "1.5.2": "1-5-2",
  "Beta 1.7.3": "b1-7-3", "Beta 1.3": "b1-3", "Alpha 1.2.6": "a1-2-6", "Indev": "indev"
};
const CAPA_CLIENTE = [[/^tuff/i, "tuff"], [/^eclipse/i, "eclipse"], [/^myven/i, "myven"], [/^precision/i, "precision"],
  [/^eaglet\b/i, "eaglet"], [/^eb /i, "eb"], [/^reflex/i, "reflex"], [/^resent/i, "resent"]];

// "Eaglercraft 1.12.2 (WASM-GC)" -> name "Eaglercraft 1.12.2", build WASM-GC ("... (WASM) 2" is a second WASM build)
// old versions that stay on the Versions page (the rest of their era is one click away on Installations)
const NA_LISTA = new Set(["Indev", "Infdev", "Alpha 1.2.6", "Beta 1.3", "Beta 1.7.3", "Beta 1.8.1", "Classic 0.30", "rd-132211"]);
const TEC = /\s*\((JS|WASM|WASM-GC)\)(?:\s(\d+))?$/;
const PT_EN = [[/\(texturas normais\)/, "(normal textures)"]];
const grupos = new Map();
for (const j of jogos) {
  const m = j.nome.match(TEC) || [];
  const tec = (m[1] || "") + (m[2] ? " " + m[2] : "");
  let nome = j.nome.replace(TEC, "");
  for (const [de, para] of PT_EN) nome = nome.replace(de, para);
  if (!grupos.has(nome)) grupos.set(nome, []);
  grupos.get(nome).push({ j, tec });
}

const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let semente = 7;
const versoes = [...grupos].map(([nome, builds]) => {
  const j0 = builds[0].j;
  const selo = j0.tipo || j0.selo;
  const titulo = nome.replace(/^Eaglercraft (?=\S)/, "") || nome;
  const versao = (nome.match(/\d+\.\d+(?:\.\d+)?/) || [])[0];
  const desc = ESPECIAIS[j0.id] || DESC[selo] || (versao ? `Minecraft Java ${versao}, playable right in your browser.` : "Playable right in your browser.");
  const capa = CAPAS[titulo] || (selo === "Cliente" || selo === "Especial" ? (CAPA_CLIENTE.find(([r]) => r.test(titulo)) || [])[1] : null);
  const pop = Math.max(...builds.map((b) => b.j.popularidade || 0));
  const ordenados = builds.sort((a, b) => ["WASM-GC", "WASM", "JS", ""].indexOf(a.tec) - ["WASM-GC", "WASM", "JS", ""].indexOf(b.tec));
  // build labels: "WASM" and "JS" (the launcher's WASM/JS preference picks by these). A build with no tag next to
  // others is a JS one. When a game has both WASM and WASM-GC, each keeps its own name.
  const tecs = builds.map((b) => b.tec);
  const doisWasm = tecs.filter((t) => t.startsWith("WASM")).length > 1;
  const rotulos = new Set();
  const bs = ordenados.map(({ j, tec }) => {
    let label = builds.length === 1 ? "" : tec.startsWith("WASM") ? (doisWasm ? tec.replace(/ \d+$/, " (other)") : "WASM") : tec || "JS";
    if (rotulos.has(label)) label = label === "JS" ? "JS (other)" : label + " (other)";
    rotulos.add(label);
    const local = j.pasta + (j.arquivo || "index.html");
    return { label, play: "", local, dl: "", gid: j.id, ...(j.nuvem ? { nuvem: j.nuvem } : {}) };
  });
  return {
    id: slug(nome), title: titulo, name: nome, group: selo === "Cliente" ? "modded" : "vanilla",
    ...(EDICAO[selo] ? { edition: EDICAO[selo] } : {}),
    ...(capa ? { image: `images/${capa}.webp` } : {}),
    ...(capa && existsSync(`images/${capa}-banner.webp`) ? { banner: `images/${capa}-banner.webp` } : {}),
    _pop: pop, ...(j0.id === "26-4" ? { tag: "Newest" } : /^(Versão)$/.test(selo) && versao && /^26\./.test(versao) ? { tag: "New" } : {}),
    // the old test builds (Pre-Classic, Classic, Indev, Alpha, Beta) live on the Installations page, except a few classics
    ...(/^(Pré-Classic|Classic|Indev|Alpha|Beta)$/.test(selo) && !NA_LISTA.has(titulo) ? { catalog: true } : {}),
    desc, scene: { ...CENAS[j0.bioma] || CENAS.campo, seed: semente++ },
    builds: bs
  };
});
// popularity rank (1 = most popular); the list order is the "Popular" order, 26.4 first
versoes.sort((a, b) => b._pop - a._pop || a.name.localeCompare(b.name, "en", { numeric: true }));
versoes.forEach((v, i) => { v.pop = i + 1; delete v._pop; });

const cabeca = `/* ============================================================
   VERSION LIST, made by scripts/gerar-versoes.mjs from games/jogos.js and games/lista.js.
   Don't edit by hand: add the game file to games/lista/ and run  npm run lista
   Fields (same as FeatherLauncher's list): id, title, name, group, edition, image, pop, tag, desc,
   scene (background art colours), builds [{label "WASM" | "JS" | "", local (path to the game page),
   gid (our game id: cloud backups and play stats), nuvem (which browser databases hold the worlds)}]
   ============================================================ */
window.GROUPS = [
  {id:"vanilla", title:"Versions", blurb:"Every Minecraft version, from the newest update back to Pre-Classic."},
  {id:"modded", title:"Clients", blurb:"Clients made by the community on top of Eaglercraft."}
];
window.EDITIONS = [
  {id:"java", name:"Java"},
  {id:"modded", name:"Clients", heading:"Community clients", intro:"Clients made by the community on top of Eaglercraft, with their own menus and mods."},
  {id:"wispcraft", name:"Wispcraft", heading:"Wispcraft builds", intro:"These builds connect to regular Java Edition servers through a proxy. Signing in with a Microsoft account happens inside the game."},
  {id:"special", name:"Special", heading:"Something different", intro:"Games in the blocky style that aren't a regular Minecraft version."}
];
window.L_isoHref = function (b) { return b.local; };
window.VERSIONS = `;
writeFileSync("js/clients.js", cabeca + JSON.stringify(versoes, null, 1) + ";\n");

const tamanhos = {};
for (const v of versoes) for (const b of v.builds) {
  try { tamanhos[b.local] = statSync(decodeURIComponent(b.local)).size; } catch (e) { /* file missing */ }
}
writeFileSync("js/client-sizes.js", "/* Made by scripts/gerar-versoes.mjs: game page sizes, for the loading screen's progress bar. */\n" +
  "window.CLIENT_SIZES = " + JSON.stringify(tamanhos, null, 1) + ";\nwindow.CLIENT_FILES = {};\nwindow.CLIENT_JOIN = {};\n");

const builds = versoes.reduce((n, v) => n + v.builds.length, 0);
console.log(`${versoes.length} versions, ${builds} builds in js/clients.js`);
const porEd = {};
for (const v of versoes) porEd[v.edition || "java"] = (porEd[v.edition || "java"] || 0) + 1;
console.log(porEd);
