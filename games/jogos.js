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
    nuvem        (opcional) { bancos: "worlds" } diz quais bancos do
                 navegador guardam os mundos, para o backup na nuvem.
                 Use { ligada: false } para desligar a nuvem num jogo.
*/
window.BLOCARIO_JOGOS = [
  {
    id: "26-3",
    capa: "assets/capas/26.3.jpg",
    capaLarga: "assets/capas/26.3-larga.jpg",
    nome: "26.3",
    titulo: "Eaglercraft 26.3",
    descricao: "Uma versão recente no navegador, com blocos, mobs e biomas novos em cima dos clássicos.",
    pasta: "games/26.3/",
    bioma: "nether",
    selo: "Novo",
    tipo: "Versão",            // grupo no filtro "Tipo" (sem ele, usa o selo)
    popularidade: 120,
    adicionado: "2026-12-12",
    nuvem: { bancos: "worlds" }   // nome (ou parte do nome) dos bancos IndexedDB com os mundos
  }
];
