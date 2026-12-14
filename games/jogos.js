/*
  CATÁLOGO DE JOGOS DO BLOCÁRIO
  ------------------------------------------------------------
  Jogos de um arquivo só (.html): coloque em games/lista/ e rode
  "npm run lista". O nome do arquivo vira o nome do jogo (games/lista.js).

  Para adicionar um jogo com pasta própria:
  1. Crie uma pasta dentro de /games (ex.: games/1.8.8/)
  2. Coloque nela o build do Eaglercraft (o index.html "offline"
     ou o index.html + classes.js + assets.epk etc.)
  3. Acrescente um item na lista abaixo apontando para a pasta.

  Campos:
    id           identificador único, sem espaços
    nome         texto curto que aparece embaixo do card
    titulo       título grande do painel lateral
    descricao    uma ou duas frases
    pasta        caminho da pasta do jogo, a partir da raiz do site
    arquivo      arquivo a abrir dentro da pasta (padrão: index.html)
    bioma        arte da capa: campo, neve, nether, oceano, deserto,
                 caverna, cerejeira, fim, floresta, pantano
    selo         texto pequeno da capa (opcional)
    popularidade número; quanto maior, mais para cima em "Popular"
    adicionado   data AAAA-MM-DD, usada em "Mais recentes"
    capa         imagem vertical do card (proporção ~16:21),
                 ex.: assets/capas/1.8.8.jpg
    capaLarga    (opcional) imagem horizontal para o painel lateral
                 (proporção ~16:9); sem ela, o painel usa a "capa"
                 Se o arquivo não existir, aparece a pixel art do bioma.
    nuvem        (opcional) { bancos: "^nome$" } (regex) diz quais bancos do
                 navegador guardam os mundos, para o backup na nuvem.
                 Use { ligada: false } para desligar a nuvem num jogo.
*/
window.BLOCARIO_JOGOS = [
  {
    id: "26-4",
    nome: "Eaglercraft 26.4",
    titulo: "Eaglercraft 26.4",
    descricao: "A versão mais nova do Eaglercraft, com os blocos, mobs e biomas mais recentes.",
    pasta: "games/26.4/",
    bioma: "nether",
    selo: "Novo",
    tipo: "Versão",
    popularidade: 130,
    adicionado: "2026-12-14",
    nuvem: { bancos: "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_worlds$" }
  },
  {
    id: "26-3",
    nome: "Eaglercraft 26.3",
    titulo: "Eaglercraft 26.3",
    descricao: "Uma versão recente no navegador, com blocos, mobs e biomas novos em cima dos clássicos.",
    pasta: "games/26.3/",
    bioma: "nether",
    selo: "Versão",
    tipo: "Versão",            // grupo no filtro "Tipo" (sem ele, usa o selo)
    popularidade: 110,
    adicionado: "2026-12-12",
    nuvem: { bancos: "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_worlds$" }   // regex com o nome dos bancos IndexedDB dos mundos
  }
];
