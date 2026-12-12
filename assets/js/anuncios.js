// Mostra anúncios nos elementos <div class="anuncio" data-slot="..."></div>
// conforme assets/js/anuncios-config.js. Expõe window.BlocarioAnuncios.
(function () {
  const cfg = window.BLOCARIO_ANUNCIOS || { provedor: "nenhum" };
  const teste = new URLSearchParams(location.search).get("anuncios") === "teste";
  const provedor = teste ? "teste" : cfg.provedor;

  // formatos de cada espaço: [largura, altura] em telas largas e estreitas
  const FORMATOS = {
    lista:        { largo: [728, 90],  estreito: [320, 100] },
    lateral:      { largo: [160, 600], estreito: null },
    abaixoDoJogo: { largo: [728, 90],  estreito: [320, 100] },
    antesDoJogo:  { largo: [300, 250], estreito: [300, 250] }
  };

  let scriptCarregado = null;
  function carregarScript(src, attrs = {}) {
    if (scriptCarregado) return scriptCarregado;
    scriptCarregado = new Promise((ok, erro) => {
      const s = document.createElement("script");
      s.async = true;
      s.src = src;
      Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
      s.onload = ok;
      s.onerror = () => erro(new Error("bloqueador de anúncios ou rede"));
      document.head.appendChild(s);
    });
    return scriptCarregado;
  }

  function ativo(slot) {
    if (provedor === "teste") return true;
    if (provedor === "adsense") return slot !== "antesDoJogo" && !!(cfg.adsense && cfg.adsense.slots && cfg.adsense.slots[slot]);
    if (provedor === "nitropay") return !!(cfg.nitropay && cfg.nitropay.siteId);
    return false;
  }

  function preencher(el) {
    const slot = el.dataset.slot;
    if (el.dataset.pronto || !ativo(slot)) return;
    const f = FORMATOS[slot] || FORMATOS.lista;
    const estreito = innerWidth < 760;
    const tam = (estreito ? f.estreito : f.largo) || f.largo;
    if (estreito && !f.estreito) return;
    el.dataset.pronto = "1";
    el.hidden = false;
    el.classList.add("anuncio-ativo");
    el.innerHTML = `<span class="anuncio-rotulo">Anúncio</span><div class="anuncio-caixa" style="--l:${tam[0]}px;--a:${tam[1]}px"></div>`;
    const caixa = el.querySelector(".anuncio-caixa");

    if (provedor === "teste") {
      caixa.classList.add("anuncio-teste");
      caixa.textContent = `${slot} · ${tam[0]}×${tam[1]}`;
      return;
    }

    if (provedor === "adsense") {
      caixa.innerHTML = `<ins class="adsbygoogle" style="display:block;width:100%;height:100%"
        data-ad-client="${cfg.adsense.cliente}" data-ad-slot="${cfg.adsense.slots[slot]}"
        ${slot === "lateral" ? "" : 'data-ad-format="auto" data-full-width-responsive="true"'}></ins>`;
      carregarScript(`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${cfg.adsense.cliente}`, { crossorigin: "anonymous" })
        .then(() => (window.adsbygoogle = window.adsbygoogle || []).push({}))
        .catch(() => el.remove());
      return;
    }

    if (provedor === "nitropay") {
      const id = "blocario-ad-" + slot;
      caixa.id = id;
      window.nitroAds = window.nitroAds || { createAd: function () { return new Promise((r) => { window.nitroAds.queue.push(["createAd", arguments, r]); }); }, addUserToken: function () { window.nitroAds.queue.push(["addUserToken", arguments]); }, queue: [] };
      carregarScript(`https://s.nitropay.com/ads-${cfg.nitropay.siteId}.js`, { "data-cfasync": "false" }).catch(() => el.remove());
      window.nitroAds.createAd(id, {
        refreshTime: 30,
        renderVisibleOnly: true,
        sizes: [[String(tam[0]), String(tam[1])]],
        report: { enabled: true, icon: true, wording: "Denunciar anúncio", position: "bottom-right" }
      });
    }
  }

  function iniciar(raiz = document) {
    raiz.querySelectorAll(".anuncio[data-slot]").forEach(preencher);
  }

  window.BlocarioAnuncios = {
    iniciar,
    ativo,
    get emTeste() { return provedor === "teste"; },
    segundosAntes: Math.max(0, Number(cfg.antesDoJogoSegundos) || 0)
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => iniciar());
  else iniciar();
})();
