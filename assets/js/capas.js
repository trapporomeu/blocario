/* Gera capas em pixel art (originais) para cada jogo, a partir do bioma. */
(function () {
  const BIOMAS = {
    campo:     { ceu: ["#5fb3ff", "#bfe6ff"], astro: "#fff4a8", topo: "#5cb836", meio: "#8a5a32", fundo: "#7b7b7b", extra: "arvore", folha: "#2f8a2a", tronco: "#6b4524" },
    floresta:  { ceu: ["#3f8fd8", "#a8dcff"], astro: "#fff4a8", topo: "#3f9a2c", meio: "#7a4e2b", fundo: "#6d6d6d", extra: "arvoreDensa", folha: "#1f6b22", tronco: "#5a3a1e" },
    cerejeira: { ceu: ["#7ab8ff", "#ffd9ef"], astro: "#fff7c2", topo: "#6cc040", meio: "#8a5a32", fundo: "#808080", extra: "arvore", folha: "#ff9fd0", tronco: "#4a2a1a" },
    neve:      { ceu: ["#1c3c8c", "#7fb2f0"], astro: "#ffffff", topo: "#f4fbff", meio: "#8a5a32", fundo: "#7b7b7b", extra: "pico", folha: "#a9e2ff", tronco: "#d6f1ff", neve: true },
    deserto:   { ceu: ["#f2a65a", "#ffe2a8"], astro: "#fff2c0", topo: "#ecd48c", meio: "#d9bc6e", fundo: "#c7a35a", extra: "cacto", folha: "#3e8f2e", tronco: "#3e8f2e" },
    oceano:    { ceu: ["#2a7fe0", "#9fd8ff"], astro: "#fff4a8", topo: "#e6d38a", meio: "#d4bf74", fundo: "#7b7b7b", extra: "agua", folha: "#2f8a2a", tronco: "#6b4524" },
    pantano:   { ceu: ["#4f6f5a", "#a6c4a0"], astro: "#e8f0c0", topo: "#4b7a2a", meio: "#5a4028", fundo: "#5d5d5d", extra: "arvore", folha: "#3b5e1f", tronco: "#4a3520" },
    caverna:   { ceu: ["#0d0f14", "#262a33"], astro: null,      topo: "#6e6e6e", meio: "#575757", fundo: "#3f3f3f", extra: "minerio", folha: "#ff3b2f", tronco: "#4aa3ff", escuro: true },
    nether:    { ceu: ["#3a0a0a", "#a0261a"], astro: null,      topo: "#8f2b2b", meio: "#6e1f1f", fundo: "#4a1414", extra: "lava", folha: "#ff7a1a", tronco: "#ffd23a", escuro: true },
    fim:       { ceu: ["#0b0718", "#2a1a4a"], astro: "#d7c6ff", topo: "#e9e6b0", meio: "#d4d09a", fundo: "#bcb77e", extra: "torre", folha: "#c46bff", tronco: "#1a1028", escuro: true }
  };

  function rng(semente) {
    let h = 2166136261;
    for (const c of semente) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5; let t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sombra(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, ((n >> 16) & 255) * f));
    const g = Math.min(255, Math.max(0, ((n >> 8) & 255) * f));
    const b = Math.min(255, Math.max(0, (n & 255) * f));
    return `rgb(${r | 0},${g | 0},${b | 0})`;
  }

  function desenhar(canvas, jogo) {
    const b = BIOMAS[jogo.bioma] || BIOMAS.campo;
    const r = rng(jogo.id);
    const C = 32, L = 42, P = 10;           // colunas, linhas, tamanho do pixel
    canvas.width = C * P; canvas.height = L * P;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    const px = (x, y, cor) => { ctx.fillStyle = cor; ctx.fillRect(x * P, y * P, P, P); };

    // céu em faixas
    for (let y = 0; y < L; y++) {
      const t = y / L;
      const a = parseInt(b.ceu[0].slice(1), 16), z = parseInt(b.ceu[1].slice(1), 16);
      const mix = (s) => (((a >> s) & 255) * (1 - t) + ((z >> s) & 255) * t) | 0;
      const faixa = Math.floor(t * 8) / 8;
      ctx.fillStyle = `rgb(${mix(16)},${mix(8)},${mix(0)})`;
      ctx.fillRect(0, y * P, C * P, P);
      void faixa;
    }

    // estrelas / partículas
    const nEst = b.escuro ? 40 : 6;
    for (let i = 0; i < nEst; i++) {
      px((r() * C) | 0, (r() * 18) | 0, b.escuro ? (jogo.bioma === "nether" ? "#ff9a3a" : "#ffffff") : "rgba(255,255,255,.7)");
    }

    // astro
    if (b.astro) {
      const ax = 4 + ((r() * 20) | 0), ay = 12 + ((r() * 4) | 0);
      for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) px(ax + x, ay + y, b.astro);
    }

    // nuvens
    if (!b.escuro) {
      for (let n = 0; n < 3; n++) {
        const nx = (r() * C) | 0, ny = 14 + ((r() * 6) | 0), w = 4 + ((r() * 5) | 0);
        for (let x = 0; x < w; x++) { px((nx + x) % C, ny, "rgba(255,255,255,.85)"); if (x > 0 && x < w - 1) px((nx + x) % C, ny - 1, "rgba(255,255,255,.85)"); }
      }
    }

    // relevo
    const alturas = [];
    let h = 30 + ((r() * 3) | 0);
    for (let x = 0; x < C; x++) {
      h += Math.round((r() - 0.5) * 2.2);
      h = Math.max(25, Math.min(34, h));
      alturas.push(jogo.bioma === "oceano" && x > 10 && x < 26 ? 36 : h);
    }

    // água do oceano
    if (b.extra === "agua") {
      for (let x = 0; x < C; x++) for (let y = 31; y < 36; y++) px(x, y, y === 31 ? "#6cc4ff" : "#2f7fd8");
    }

    for (let x = 0; x < C; x++) {
      const t = alturas[x];
      for (let y = t; y < L; y++) {
        let cor;
        if (y === t) cor = b.topo;
        else if (y < t + 4) cor = b.meio;
        else cor = b.fundo;
        // textura
        const f = 0.86 + r() * 0.24;
        px(x, y, sombra(cor, f));
        if (y === t && !b.escuro && !b.neve && b.extra !== "cacto" && b.extra !== "agua") px(x, y + 1, sombra(b.topo, 0.75));
      }
    }

    // minérios na pedra
    const nMin = b.extra === "minerio" ? 26 : 8;
    const corMin = b.extra === "minerio" ? ["#ff3b2f", "#4aa3ff", "#ffd23a", "#3ee07a"] :
                   jogo.bioma === "nether" ? ["#ffe9b8"] : ["#2a2a2a", "#d9a066"];
    for (let i = 0; i < nMin; i++) {
      const x = (r() * C) | 0, y = alturas[x] + 5 + ((r() * (L - alturas[x] - 5)) | 0);
      if (y < L) px(x, y, corMin[(r() * corMin.length) | 0]);
    }

    // decorações
    const arvore = (x, alto, folha, tronco) => {
      const base = alturas[x] - 1;
      for (let i = 0; i < alto; i++) px(x, base - i, tronco);
      const topo = base - alto;
      for (let dx = -2; dx <= 2; dx++) for (let dy = -1; dy <= 1; dy++) {
        if (Math.abs(dx) === 2 && dy === -1) continue;
        if (x + dx >= 0 && x + dx < C) px(x + dx, topo + dy, sombra(folha, 0.85 + r() * 0.3));
      }
      px(x, topo - 2, folha);
    };

    if (b.extra === "arvore" || b.extra === "arvoreDensa") {
      const qtd = b.extra === "arvoreDensa" ? 5 : 3;
      for (let i = 0; i < qtd; i++) arvore(2 + ((r() * (C - 4)) | 0), 3 + ((r() * 3) | 0), b.folha, b.tronco);
    } else if (b.extra === "cacto") {
      for (let i = 0; i < 4; i++) {
        const x = 1 + ((r() * (C - 2)) | 0), a = 2 + ((r() * 3) | 0);
        for (let k = 0; k < a; k++) px(x, alturas[x] - 1 - k, sombra(b.folha, 0.9 + r() * 0.2));
      }
    } else if (b.extra === "pico") {
      for (let i = 0; i < 3; i++) {
        const x = 2 + ((r() * (C - 4)) | 0), a = 5 + ((r() * 6) | 0);
        for (let k = 0; k < a; k++) { px(x, alturas[x] - 1 - k, b.folha); if (k < a / 2) px(x + 1, alturas[x] - 1 - k, b.tronco); }
      }
    } else if (b.extra === "lava") {
      for (let x = 0; x < C; x++) if (alturas[x] >= 31) for (let y = 31; y < alturas[x]; y++) px(x, y, y === 31 ? b.tronco : b.folha);
      for (let i = 0; i < 2; i++) {             // cascata de lava
        const x = (r() * C) | 0;
        for (let y = 0; y < alturas[x]; y += 1) if (y > 6) px(x, y, y % 3 ? b.folha : b.tronco);
      }
    } else if (b.extra === "torre") {
      for (let i = 0; i < 3; i++) {
        const x = 2 + ((r() * (C - 6)) | 0), a = 8 + ((r() * 8) | 0);
        for (let k = 0; k < a; k++) { px(x, alturas[x] - 1 - k, b.tronco); px(x + 1, alturas[x] - 1 - k, sombra(b.tronco, 1.6)); }
        px(x, alturas[x] - 1 - a, b.folha); px(x + 1, alturas[x] - 1 - a, b.folha);
      }
    }

    // personagem (bonequinho de blocos, original)
    const cx = 13 + ((r() * 6) | 0), base = alturas[cx] - 1;
    const pele = "#e0a878", camisa = ["#2f9bd8", "#e0453a", "#7a4fd0", "#3fb36b"][(r() * 4) | 0];
    const calca = "#3a3a7a", cabelo = ["#3a2412", "#e8c060", "#1a1a1a", "#c0501f"][(r() * 4) | 0];
    for (let k = 0; k < 2; k++) { px(cx, base - k, calca); px(cx + 1, base - k, calca); }
    for (let k = 2; k < 5; k++) { px(cx, base - k, camisa); px(cx + 1, base - k, camisa); px(cx - 1, base - k, k === 2 ? pele : camisa); px(cx + 2, base - k, k === 2 ? pele : camisa); }
    px(cx, base - 5, pele); px(cx + 1, base - 5, pele);
    px(cx, base - 6, cabelo); px(cx + 1, base - 6, cabelo);
    px(cx + 1, base - 5, "#2a1a10");

    // vinheta inferior para o título
    const g = ctx.createLinearGradient(0, 0, 0, L * P);
    g.addColorStop(0, "rgba(0,0,0,.45)");
    g.addColorStop(0.22, "rgba(0,0,0,0)");
    g.addColorStop(0.75, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(0,0,0,.35)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, C * P, L * P);
  }

  window.BlocarioCapas = { desenhar, BIOMAS };
})();
