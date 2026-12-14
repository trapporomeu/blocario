// Transforma o nome de um arquivo de jogo num nome organizado e padronizado.
//   eaglercraft_26.3.html            -> Eaglercraft 26.3
//   Eaglercraft_1.12.2-WASM-GC.html  -> Eaglercraft 1.12.2 (WASM-GC)
//   Classic 0.0.12a_3-JS.html        -> Eaglercraft Classic 0.0.12a_3 (JS)
//   wispcraft-Eaglercraft-1.12.html  -> Eaglercraft 1.12 Wispcraft
// Padrão:  <nome> <versão> [variante] (JS | WASM | WASM-GC)
// Para um caso que a regra não acerta, ponha o nome certo em CASOS_ESPECIAIS.

const CASOS_ESPECIAIS = {
  "eaglercraftx-194": "EaglercraftL 1.9",            // o próprio arquivo se chama assim
  "pre-release-160052": "Eaglercraft rd-160052 (WASM-GC)",
  "EagletWithNormalResources": "Eaglet (texturas normais)",
  "mc4k": "Minecraft 4k",
  "eagler-indev": "Eaglercraft Indev",
  "Eaglercraft Mobile": "Eaglercraft Mobile",
  "eaglercraft-26.3": "Eaglercraft 26.3 Zeus",       // o 26.3 principal fica em games/jogos.js
  "Eaglercraft-Indev-20100218-0016-JS": "Eaglercraft Indev 20100218-0016 (JS)",
  "Eaglercraft-Indev-20100218-0016-WASM-GC": "Eaglercraft Indev 20100218-0016 (WASM-GC)"
};

// palavras com a grafia certa (o resto ganha a primeira letra maiúscula)
const GRAFIA = {
  eaglercraft: "Eaglercraft", eaglercraftx: "EaglercraftX", eaglercraftz: "EaglercraftZ", eaglercraftl: "EaglercraftL",
  classic: "Classic", alpha: "Alpha", beta: "Beta", indev: "Indev", infdev: "Infdev",
  client: "Client", forge: "Forge", wispcraft: "Wispcraft", novix: "Novix", scratch: "Scratch",
  koneclient: "Koneclient", pixelclient: "PixelClient", eaglymc: "EaglyMC", eaglet: "Eaglet",
  n0va: "N0VA", eb: "EB", cu4: "CU4", u1: "U1", nextgen: "Nextgen", "4k": "4k"
};
const FASES = /^(Classic|Alpha|Beta|Indev|Infdev)$/;

export function nomeDoJogo(arquivo) {
  let s = arquivo.replace(/\.html$/i, "").trim();
  if (CASOS_ESPECIAIS[s]) return CASOS_ESPECIAIS[s];

  // 1) tecnologia: JS / WASM / WASM-GC (vai para o fim, entre parênteses)
  let tec = "";
  // (o "_" conta como separador: Eaglercraft_1.2.5_wasm)
  s = s.replace(/[\s_-]*(?<![a-z0-9])wasm[\s_-]*gc(?![a-z0-9])/i, () => { tec = "WASM-GC"; return " "; });
  if (!tec) s = s.replace(/[\s_-]*(?<![a-z0-9])wasm(?![a-z0-9])/i, () => { tec = "WASM"; return " "; });
  s = s.replace(/[\s_-]*(?<![a-z0-9])(js|javascript|javs)(?![a-z0-9])/i, () => { if (!tec) tec = "JS"; return " "; });

  // 2) Wispcraft vira variante no fim
  let wisp = false;
  s = s.replace(/\bwispcraft\b[\s_-]*/i, () => { wisp = true; return ""; });

  // 3) versões escritas com _ ou - no lugar do ponto: 1_0_0, 1-21-11, 1_3_2
  s = s.replace(/(^|[^\d.])(\d{1,2})[_-](\d{1,2})[_-](\d{1,2})(?![\d.])/g, "$1$2.$3.$4");
  // 4) o _ de sub-versão fica (Alpha 1.0.1_01, Classic 0.0.12a_3); os outros _ e - viram espaço
  s = s.replace(/(\d[a-z]?)_(\d{1,2})(?![\d.])/gi, "$1\u0000$2");
  s = s.replace(/\brd-(\d)/gi, "rd\u0001$1");                  // rd-131655 é o nome de verdade
  s = s.replace(/[_-]+/g, " ").replace(/\u0000/g, "_").replace(/\u0001/g, "-");
  // 5) "b1.1" -> "Beta 1.1"; "pre 5" -> "Pre-release 5"
  s = s.replace(/\bb(\d+\.\d)/i, "Beta $1").replace(/\bpre (\d+)\b/i, "Pre-release $1")
    .replace(/\btb(\d+)\b/i, "Test Build $1")
    .replace(/\bforge (\d[\d.]*)/i, "$1 Forge");            // Forge vem depois da versão

  // 6) grafia das palavras
  let palavras = s.replace(/\s+/g, " ").trim().split(" ").map((p) => {
    const k = p.toLowerCase();
    if (GRAFIA[k]) return GRAFIA[k];
    if (/^\d|^rd-/i.test(p)) return p.toLowerCase();
    if (/^[A-Z0-9]+$/.test(p) && p.length > 1) return p;   // siglas (EB, N0VA)
    return p[0].toUpperCase() + p.slice(1);
  });
  // "Client" grudado no nome: Huzzium Client, Prism Client, Tuff Client...
  // 7) versões antigas e "rd-" ganham "Eaglercraft" na frente, como as outras
  if (FASES.test(palavras[0]) || /^rd-/.test(palavras[0])) palavras.unshift("Eaglercraft");
  let nome = palavras.join(" ");
  if (wisp) nome += " Wispcraft";
  if (tec) nome += ` (${tec})`;
  return nome;
}
