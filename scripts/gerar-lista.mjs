// Gera games/lista.js a partir dos arquivos .html em games/lista/.
// O nome de cada arquivo vira o nome do jogo.
// Uso: coloque (ou tire) arquivos em games/lista/ e rode:  npm run lista
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PASTA = "games/lista";
const hoje = new Date().toISOString().slice(0, 10);

// grupos, do mais específico para o mais geral
const GRUPOS = [
  { selo: "Wispcraft", bioma: "fim", teste: /wispcraft/i,
    desc: "Versão com Wispcraft, que conecta em servidores Java comuns por um proxy." },
  { selo: "Pré-Classic", bioma: "caverna", teste: /^(rd-|pre-release)/i,
    desc: "Uma das primeiras versões de teste do Minecraft (2009): só colocar e quebrar blocos." },
  { selo: "Classic", bioma: "campo", teste: /classic/i,
    desc: "Minecraft Classic (2009): construir com os blocos básicos, sem fome e sem crafting." },
  { selo: "Indev", bioma: "floresta", teste: /indev|infdev/i,
    desc: "Fase Indev/Infdev (2010): chegam o crafting, os mobs e os mundos maiores." },
  { selo: "Alpha", bioma: "deserto", teste: /alpha/i,
    desc: "Minecraft Alpha (2010): sobrevivência, redstone e, a partir da 1.2, o Nether." },
  { selo: "Beta", bioma: "oceano", teste: /beta|(^|[^a-z])b1\./i,
    desc: "Minecraft Beta (2010–2011): camas, pistões, fome e vilas foram chegando." },
  { selo: "Cliente", bioma: "nether", teste: /client|precision|eaglymc|n0va|novix|eaglercraftz/i,
    desc: "Cliente feito em cima do Eaglercraft, com mods de interface e ajustes de desempenho." },
  { selo: "Especial", bioma: "cerejeira", teste: /scratch|4k|minicraft|mobile|eaglet|koneclient/i,
    desc: "Um jogo diferente no estilo Minecraft." },
  { selo: "Versão", bioma: "neve", teste: /./,
    desc: null }   // descrição montada com o número da versão
];

// versões mais procuradas sobem em "Popular"
const POPULARES = [[/1\.8\.8|eaglercraftx/i, 90], [/1\.12/i, 80], [/26\.\d/i, 85], [/1\.21|1\.20/i, 75], [/1\.16|1\.17/i, 65], [/1\.5\.2/i, 60]];

const limpar = (n) => n.replace(/\.html$/i, "").replace(/_/g, " ").replace(/\s+/g, " ").trim();
const slug = (n) => "l-" + n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const jogos = readdirSync(PASTA)
  .filter((f) => f.toLowerCase().endsWith(".html"))
  .map((arquivo) => {
    const nome = limpar(arquivo);
    const g = GRUPOS.find((x) => x.teste.test(arquivo));
    const versao = (nome.match(/\d+\.\d+(?:\.\d+)?/) || [])[0];
    const tec = /wasm/i.test(arquivo) ? " Versão WASM: mais rápida em navegadores recentes."
      : /(^|[^a-z])(js|javascript|javs)([^a-z]|$)/i.test(arquivo) ? " Versão JavaScript: roda em mais navegadores." : "";
    const desc = (g.desc || (versao ? `Minecraft Java ${versao} rodando direto no navegador.` : "Minecraft rodando direto no navegador.")) + tec;
    const pop = (POPULARES.find(([r]) => r.test(arquivo)) || [0, 20])[1];
    const mb = Math.round(statSync(join(PASTA, arquivo)).size / 1048576);
    return {
      id: slug(nome), nome, titulo: nome, descricao: desc + (mb ? ` (${mb} MB)` : ""),
      pasta: "games/lista/", arquivo: encodeURIComponent(arquivo),
      bioma: g.bioma, selo: g.selo, popularidade: pop, adicionado: hoje
    };
  })
  .sort((a, b) => a.nome.localeCompare(b.nome, "pt", { numeric: true }));

// ids repetidos ganham um número no fim
const vistos = {};
for (const j of jogos) { vistos[j.id] = (vistos[j.id] || 0) + 1; if (vistos[j.id] > 1) j.id += "-" + vistos[j.id]; }

writeFileSync("games/lista.js",
  "// GERADO por scripts/gerar-lista.mjs a partir de games/lista/*.html. Não edite à mão: rode  npm run lista\n" +
  "window.BLOCARIO_JOGOS = (window.BLOCARIO_JOGOS || []).concat(" + JSON.stringify(jogos, null, 1) + ");\n");
console.log(jogos.length + " jogos em games/lista.js");
const porGrupo = {};
for (const j of jogos) porGrupo[j.selo] = (porGrupo[j.selo] || 0) + 1;
console.log(porGrupo);
