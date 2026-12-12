// Página Notícias: mostra a lista de noticias/noticias.js
(function () {
  const alvo = document.getElementById("noticias");
  const lista = window.BLOCARIO_NOTICIAS || [];
  const data = (d) => new Date(d + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
  // o texto vem do nosso próprio arquivo; só deixamos passar links
  const limpar = (t) => String(t).replace(/<(?!\/?a(\s+href="[^"<>]*")?\s*>)[^>]*>/gi, "");
  alvo.innerHTML = lista.length ? lista.map((n) => `
    <article class="noticia">
      <time datetime="${n.data}">${data(n.data)}</time>${n.selo ? `<span class="selo">${limpar(n.selo)}</span>` : ""}
      <h2>${limpar(n.titulo)}</h2>
      ${(n.texto || []).map((p) => `<p>${limpar(p)}</p>`).join("")}
      ${n.itens && n.itens.length ? `<ul>${n.itens.map((i) => `<li>${limpar(i)}</li>`).join("")}</ul>` : ""}
    </article>`).join("") : `<p class="vazio">Nenhuma notícia por enquanto.</p>`;
  alvo.setAttribute("aria-busy", "false");
})();
