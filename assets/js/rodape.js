// Rodapé do site (todas as páginas, menos a tela do jogo), com a escolha de idioma.
// Monta dentro do <footer class="rodape">. Os textos são em português; o idioma.js traduz.
(function () {
  const rodape = document.querySelector("footer.rodape");
  if (!rodape) return;
  const R = document.documentElement.dataset.raiz || "./";
  const I = window.BlocarioIdioma;
  const ano = new Date().getFullYear();
  const coluna = (titulo, links) => `
    <nav class="rodape-coluna" aria-label="${titulo}">
      <h3>${titulo}</h3>
      <ul>${links.map(([texto, href, fora]) => `<li><a href="${href}"${fora ? ' target="_blank" rel="noopener"' : ""}>${texto}</a></li>`).join("")}</ul>
    </nav>`;

  rodape.innerHTML = `
    <div class="rodape-grade">
      <div class="rodape-marca">
        <a href="${R}" aria-label="Blocário, página inicial"><img class="marca-logo" src="${R}assets/logo.png" alt="Blocário" width="153" height="24"></a>
        <p>Jogue Minecraft no navegador, de graça e sem instalar nada.</p>
        <label class="rodape-idioma">
          <svg class="i"><use href="#i-world"/></svg>
          <select aria-label="Idioma do site">
            ${Object.entries(I ? I.idiomas : { pt: "Português" }).map(([c, n]) => `<option translate="no" value="${c}"${I && I.atual === c ? " selected" : ""}>${n}</option>`).join("")}
          </select>
          <svg class="i seta"><use href="#i-selector"/></svg>
        </label>
      </div>
      ${coluna("Jogar", [["Jogar agora", R + "play/jogo.html?id=" + encodeURIComponent((() => { try { return localStorage.getItem("blocario.selecionado") || "26-4"; } catch (e) { return "26-4"; } })())], ["Todas as versões", R + "play/"], ["Versões antigas", R + "play/?tipo=Classic"], ["Downloads offline", R + "downloads/"], ["Skins", R + "skins/"]])}
      ${coluna("Comunidade", [["Servidores", R + "servidores/"], ["Mundos compartilhados", R + "mundos/"], ["Notícias", R + "noticias/"], ["Como jogar", R + "guia/"], ["Perguntas frequentes", R + "#perguntas"], ["GitHub", "https://github.com/trapporomeu/coal-launcher", true]])}
      ${coluna("Legal", [["Termos de uso", R + "termos/"], ["Privacidade", R + "privacidade.html"], ["Créditos", R + "creditos/"], ["Contato", R + "privacidade.html#contato"]])}
    </div>
    <div class="rodape-base">
      <span>© ${ano} Blocário. Todos os direitos reservados.</span>
      <span>Não é afiliado à Mojang ou à Microsoft.</span>
      <span>Criado por <a href="https://trapporomeu.github.io" target="_blank" rel="noopener" translate="no">Romeu Carvalho</a></span>
    </div>`;
  rodape.classList.add("rodape-novo");
  const sel = rodape.querySelector(".rodape-idioma select");
  sel.addEventListener("change", () => I && I.definir(sel.value));
})();
