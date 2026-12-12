/*
  CONFIGURAÇÃO DOS ANÚNCIOS
  ------------------------------------------------------------
  Enquanto "provedor" for "nenhum", não aparece anúncio nenhum.
  Para ver onde cada anúncio vai ficar, abra a página com ?anuncios=teste
  (ex.: /play/?anuncios=teste ou /play/jogo.html?id=26-3&anuncios=teste).

  Passo a passo completo no arquivo ANUNCIOS.md.

  Espaços (slots) que existem no site:
    lista         banner embaixo da lista de versões (/play)
    lateral       faixa vertical à direita, só em telas bem largas (/play)
    abaixoDoJogo  banner embaixo do jogo (/play/jogo.html)
    antesDoJogo   anúncio na janelinha "Iniciando jogo..." (só NitroPay:
                  o AdSense não permite anúncio em janela que cobre a página)
*/
window.BLOCARIO_ANUNCIOS = {
  provedor: "nenhum",            // "nenhum" | "adsense" | "nitropay"

  adsense: {
    cliente: "ca-pub-0000000000000000",   // seu ID de editor do AdSense
    slots: {                              // ID de cada bloco criado no AdSense
      lista: "",
      lateral: "",
      abaixoDoJogo: ""
    }
  },

  nitropay: {
    siteId: ""                            // número do site no painel da NitroPay
  },

  antesDoJogoSegundos: 5                  // tempo até liberar o "Pular"
};
