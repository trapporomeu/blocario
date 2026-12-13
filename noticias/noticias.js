// Notícias do Blocário. Para publicar uma nova, copie um bloco e coloque no TOPO da lista.
//   data:   "AAAA-MM-DD"
//   titulo: texto curto
//   selo:   (opcional) "Novo", "Correção"...
//   texto:  parágrafos (cada item da lista vira um parágrafo)
//   itens:  (opcional) lista de pontos
//   en, es: (opcional) a mesma notícia em inglês e em espanhol, com titulo/selo/texto/itens.
//           Sem eles, quem usa o site em outro idioma vê a notícia em português.
// Pode usar links: <a href="../servidores/">Servidores</a>
window.BLOCARIO_NOTICIAS = [
  {
    data: "2026-12-13",
    titulo: "Mundos compartilhados, downloads e nomes organizados",
    selo: "Novo",
    texto: [
      "Abriu o seu mundo para os amigos no jogo? Agora dá para divulgar na página <a href=\"../mundos/\">Mundos</a>: quem quiser entrar pega o código e joga junto, direto do navegador."
    ],
    itens: [
      "Página <a href=\"../downloads/\">Downloads</a>: baixe qualquer versão e jogue sem internet.",
      "Página <a href=\"../guia/\">Como jogar</a>: um guia para a primeira noite e para resolver problemas.",
      "Os nomes dos jogos ficaram organizados, sempre no mesmo padrão: Eaglercraft 1.12.2 (WASM-GC), Eaglercraft Classic 0.30 (JS)...",
      "Novas páginas de Créditos e Termos de uso, no rodapé."
    ],
    en: {
      titulo: "Shared worlds, downloads and tidy game names",
      selo: "New",
      texto: ["Opened your world to friends in the game? Now you can share it on the <a href=\"../mundos/\">Worlds</a> page: anyone who wants to join grabs the code and plays along, right from the browser."],
      itens: [
        "<a href=\"../downloads/\">Downloads</a> page: download any version and play offline.",
        "<a href=\"../guia/\">How to play</a> page: a guide for your first night and for fixing problems.",
        "Game names are now tidy and follow one pattern: Eaglercraft 1.12.2 (WASM-GC), Eaglercraft Classic 0.30 (JS)...",
        "New Credits and Terms of use pages, in the footer."
      ]
    },
    es: {
      titulo: "Mundos compartidos, descargas y nombres ordenados",
      selo: "Nuevo",
      texto: ["¿Abriste tu mundo para tus amigos en el juego? Ahora puedes anunciarlo en la página <a href=\"../mundos/\">Mundos</a>: quien quiera entrar toma el código y juega contigo, directo desde el navegador."],
      itens: [
        "Página <a href=\"../downloads/\">Descargas</a>: descarga cualquier versión y juega sin internet.",
        "Página <a href=\"../guia/\">Cómo jugar</a>: una guía para la primera noche y para resolver problemas.",
        "Los nombres de los juegos quedaron ordenados, siempre con el mismo formato: Eaglercraft 1.12.2 (WASM-GC), Eaglercraft Classic 0.30 (JS)...",
        "Nuevas páginas de Créditos y Términos de uso, en el pie de página."
      ]
    }
  },
  {
    data: "2026-12-12",
    titulo: "Rodapé novo e o site em três idiomas",
    selo: "Novo",
    texto: [
      "O Blocário agora fala português, inglês e espanhol. Troque o idioma no rodapé de qualquer página: a escolha fica guardada no seu navegador."
    ],
    en: {
      titulo: "New footer and the site in three languages",
      selo: "New",
      texto: ["Blocário now speaks Portuguese, English and Spanish. Change the language in the footer of any page: your choice is saved in your browser."]
    },
    es: {
      titulo: "Pie de página nuevo y el sitio en tres idiomas",
      selo: "Nuevo",
      texto: ["Blocário ahora habla portugués, inglés y español. Cambia el idioma en el pie de cualquier página: tu elección queda guardada en tu navegador."]
    }
  },
  {
    data: "2026-12-12",
    titulo: "Servidores, amigos em todos os jogos e quem está jogando agora",
    selo: "Novo",
    texto: [
      "Chegou a página <a href=\"../servidores/\">Servidores</a>: uma lista de servidores de Eaglercraft para jogar com outras pessoas. Cada um mostra quantos jogadores estão online, e os mais votados do mês ficam no topo."
    ],
    itens: [
      "Tem um servidor? Entre na sua conta e cadastre: cada conta pode ter até 3 na lista.",
      "Vote nos seus favoritos: um voto por servidor, por dia.",
      "A barra de Amigos e Mensagens agora aparece em todos os jogos, como um botãozinho no canto que some enquanto você joga.",
      "O backup dos mundos na nuvem passou a funcionar nas outras versões também, não só no 26.3.",
      "A página inicial e a lista de jogos mostram quantas pessoas estão jogando agora."
    ],
    en: {
      titulo: "Servers, friends in every game and who's playing right now",
      selo: "New",
      texto: ["Meet the <a href=\"../servidores/\">Servers</a> page: a list of Eaglercraft servers to play with other people. Each one shows how many players are online, and the most voted of the month stay on top."],
      itens: [
        "Have a server? Sign in and add it: each account can list up to 3.",
        "Vote for your favorites: one vote per server, per day.",
        "The Friends and Messages bar now shows up in every game, as a small button in the corner that hides while you play.",
        "Cloud backup of your worlds now works in the other versions too, not just 26.3.",
        "The home page and the game list show how many people are playing right now."
      ]
    },
    es: {
      titulo: "Servidores, amigos en todos los juegos y quién está jugando ahora",
      selo: "Nuevo",
      texto: ["Llegó la página <a href=\"../servidores/\">Servidores</a>: una lista de servidores de Eaglercraft para jugar con otras personas. Cada uno muestra cuántos jugadores están en línea, y los más votados del mes quedan arriba."],
      itens: [
        "¿Tienes un servidor? Inicia sesión y regístralo: cada cuenta puede tener hasta 3 en la lista.",
        "Vota por tus favoritos: un voto por servidor, por día.",
        "La barra de Amigos y Mensajes ahora aparece en todos los juegos, como un botoncito en la esquina que se oculta mientras juegas.",
        "La copia de seguridad de los mundos en la nube ahora funciona también en las otras versiones, no solo en la 26.3.",
        "La página de inicio y la lista de juegos muestran cuántas personas están jugando ahora."
      ]
    }
  },
  {
    data: "2026-12-12",
    titulo: "Página inicial nova e 149 versões para jogar",
    texto: [
      "O Blocário ganhou uma página inicial com os jogos mais jogados, as épocas do Minecraft (do Pré-Classic de 2009 até hoje), as skins em 3D e as perguntas mais comuns.",
      "A lista de jogos cresceu para 150 versões: Classic, Indev, Alpha, Beta, as versões 1.5.2, 1.8.8 e 1.12.2, clientes da comunidade e outras. Use o filtro \"Tipo\" na página <a href=\"../play/\">Jogar</a> para achar a sua."
    ],
    en: {
      titulo: "New home page and 149 versions to play",
      texto: [
        "Blocário got a home page with the most played games, the eras of Minecraft (from the 2009 Pre-Classic to today), 3D skins and the most common questions.",
        "The game list grew to 150 versions: Classic, Indev, Alpha, Beta, versions 1.5.2, 1.8.8 and 1.12.2, community clients and more. Use the \"Type\" filter on the <a href=\"../play/\">Play</a> page to find yours."
      ]
    },
    es: {
      titulo: "Página de inicio nueva y 149 versiones para jugar",
      texto: [
        "Blocário estrenó una página de inicio con los juegos más jugados, las épocas de Minecraft (desde el Pre-Classic de 2009 hasta hoy), las skins en 3D y las preguntas más comunes.",
        "La lista de juegos creció a 150 versiones: Classic, Indev, Alpha, Beta, las versiones 1.5.2, 1.8.8 y 1.12.2, clientes de la comunidad y otras. Usa el filtro \"Tipo\" en la página <a href=\"../play/\">Jugar</a> para encontrar la tuya."
      ]
    }
  },
  {
    data: "2026-12-12",
    titulo: "Skins em 3D para baixar",
    texto: [
      "Na página <a href=\"../skins/\">Skins</a> você vê dezenas de skins feitas pelo Blocário em 3D, gira com o mouse e baixa o PNG. Dá também para ver a skin de qualquer jogador do Minecraft pelo nome, ou abrir uma do seu computador."
    ],
    en: {
      titulo: "3D skins to download",
      texto: ["On the <a href=\"../skins/\">Skins</a> page you can see dozens of skins made by Blocário in 3D, spin them with the mouse and download the PNG. You can also see the skin of any Minecraft player by name, or open one from your computer."]
    },
    es: {
      titulo: "Skins en 3D para descargar",
      texto: ["En la página <a href=\"../skins/\">Skins</a> ves decenas de skins hechas por Blocário en 3D, las giras con el ratón y descargas el PNG. También puedes ver la skin de cualquier jugador de Minecraft por su nombre, o abrir una de tu computadora."]
    }
  }
];
