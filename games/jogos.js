/*
  CATÁLOGO DE JOGOS DO BLOCÁRIO
  ------------------------------------------------------------
  Para adicionar um jogo:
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
    popularidade: 120,
    adicionado: "2026-12-12",
    nuvem: { bancos: "worlds" }   // nome (ou parte do nome) dos bancos IndexedDB com os mundos
  },
  {
    id: "1-8-8",
    capa: "assets/capas/1.8.8.jpg",
    capaLarga: "assets/capas/1.8.8-larga.jpg",
    nome: "1.8.8",
    titulo: "Eaglercraft 1.8.8",
    descricao: "A versão clássica do PvP, leve e rápida no navegador. Boa para servidores e mundos de sobrevivência.",
    pasta: "games/1.8.8/",
    bioma: "campo",
    selo: "Clássico",
    popularidade: 100,
    adicionado: "2026-11-02"
  },
  {
    id: "1-12-2",
    capa: "assets/capas/1.12.2.jpg",
    capaLarga: "assets/capas/1.12.2-larga.jpg",
    nome: "1.12.2",
    titulo: "Eaglercraft 1.12.2",
    descricao: "Mais blocos, papagaios, concreto colorido e o livro de receitas, tudo rodando direto no navegador.",
    pasta: "games/1.12.2/",
    bioma: "cerejeira",
    selo: "World of Color",
    popularidade: 90,
    adicionado: "2026-11-20"
  },
  {
    id: "1-5-2",
    capa: "assets/capas/1.5.2.jpg",
    capaLarga: "assets/capas/1.5.2-larga.jpg",
    nome: "1.5.2",
    titulo: "Eaglercraft 1.5.2",
    descricao: "A primeira versão do Eaglercraft: redstone, comparadores e funis. Roda até em computador fraco.",
    pasta: "games/1.5.2/",
    bioma: "caverna",
    selo: "Redstone",
    popularidade: 70,
    adicionado: "2026-10-10"
  },
  {
    id: "1-8-8-wasm",
    capa: "assets/capas/1.8.8-wasm.jpg",
    capaLarga: "assets/capas/1.8.8-wasm-larga.jpg",
    nome: "1.8.8 WASM",
    titulo: "Eaglercraft 1.8.8 WASM",
    descricao: "O mesmo 1.8.8 compilado em WebAssembly: mais FPS em navegadores recentes.",
    pasta: "games/1.8.8-wasm/",
    bioma: "neve",
    selo: "Turbo",
    popularidade: 85,
    adicionado: "2026-12-01"
  },
  {
    id: "1-8-8-modpack",
    capa: "assets/capas/modpack.jpg",
    capaLarga: "assets/capas/modpack-larga.jpg",
    nome: "Modpack",
    titulo: "Modpack Blocário",
    descricao: "Um 1.8.8 com os seus mods e pacotes de recursos favoritos já instalados.",
    pasta: "games/modpack/",
    bioma: "floresta",
    selo: "Mods",
    popularidade: 60,
    adicionado: "2026-12-08"
  },
  {
    id: "nether",
    capa: "assets/capas/nether.jpg",
    capaLarga: "assets/capas/nether-larga.jpg",
    nome: "Nether",
    titulo: "Desafio do Nether",
    descricao: "Um mundo pronto para começar direto no Nether. Sobreviva se puder.",
    pasta: "games/nether/",
    bioma: "nether",
    selo: "Desafio",
    popularidade: 55,
    adicionado: "2026-12-05"
  }
];
