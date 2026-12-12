// Página Notícias: mostra a lista de noticias/noticias.js, no idioma do site quando a notícia tiver
(function () {
  const alvo = document.getElementById("noticias");
  const lista = window.BLOCARIO_NOTICIAS || [];
  const I = window.BlocarioIdioma || { atual: "pt", locale: "pt-BR" };
  const data = (d) => new Date(d + "T12:00:00").toLocaleDateString(I.locale, { day: "numeric", month: "long", year: "numeric" });
  // o texto vem do nosso próprio arquivo; só deixamos passar links
  const limpar = (t) => String(t).replace(/<(?!\/?a(\s+href="[^"<>]*")?\s*>)[^>]*>/gi, "");
  alvo.innerHTML = lista.length ? lista.map((n0) => {
    const n = Object.assign({}, n0, (I.atual !== "pt" && n0[I.atual]) || {});
    return `
    <article class="noticia" translate="no">
      <time datetime="${n.data}">${data(n.data)}</time>${n.selo ? `<span class="selo">${limpar(n.selo)}</span>` : ""}
      <h2>${limpar(n.titulo)}</h2>
      ${(n.texto || []).map((p) => `<p>${limpar(p)}</p>`).join("")}
      ${n.itens && n.itens.length ? `<ul>${n.itens.map((i) => `<li>${limpar(i)}</li>`).join("")}</ul>` : ""}
    </article>`;
  }).join("") : `<p class="vazio">Nenhuma notícia por enquanto.</p>`;
  alvo.setAttribute("aria-busy", "false");
})();
