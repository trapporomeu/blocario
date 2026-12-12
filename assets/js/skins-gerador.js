// Skins do Blocário: desenhadas por código (criação nossa), no formato padrão
// de skin 64x64 que o Minecraft e o Eaglercraft aceitam.
//
// Cada skin é uma "receita" com cores e escolhas (cabelo, roupa, acessórios).
// window.BlocarioSkins = { lista, gerar(receita) -> <canvas 64x64>, frente(canvas, costas) }
(function () {
  // ---------- receitas ----------
  // pele, cabelo: cor ou "" | estilo: curto, longo, careca, moicano, franja, coque
  // olhos | camisa, detalhe (cor), desenho: gola, ziper, listras, botoes, estampa,
  //   cinto, colete, gravata, cruz, faixa, camuflado, nenhum
  // manga: longa, curta, nenhuma | calca, sapato | perna: calca, bermuda, saia
  // extras: lista "tipo:cor" -> chapeu, bone, capacete, capuz, oculos, ninja, coroa,
  //   orelhas, bandana, chifres, astronauta, cartola, tapaolho, barba, bigode, luvas, mascara
  const P = { clara: "#f2c9a5", media: "#d9a27a", morena: "#b07a52", escura: "#7d5236", negra: "#55361f" };
  const R = (nome, o) => Object.assign({ nome, pele: P.media, cabelo: "#3b2617", estilo: "curto", olhos: "#2d4a8a",
    camisa: "#3a6fb5", detalhe: "#ffffff", desenho: "nenhum", manga: "curta", calca: "#2e3a55", sapato: "#3b2b20",
    perna: "calca", extras: "" }, o);

  const lista = [
    R("Cavaleiro", { pele: P.clara, camisa: "#8d96a3", detalhe: "#c9a227", desenho: "cruz", manga: "longa", calca: "#5f6873", sapato: "#3c4048", extras: "capacete:#aab2bd,luvas:#5f6873" }),
    R("Ninja", { pele: P.morena, cabelo: "", camisa: "#1e2029", detalhe: "#b32424", desenho: "faixa", manga: "longa", calca: "#1e2029", sapato: "#111", extras: "ninja:#1e2029" }),
    R("Robô", { pele: "#a7b1bd", cabelo: "", estilo: "careca", olhos: "#38d4ff", camisa: "#7b8795", detalhe: "#38d4ff", desenho: "ziper", manga: "longa", calca: "#5a6573", sapato: "#39414b", extras: "oculos:#38d4ff" }),
    R("Pirata", { pele: P.morena, cabelo: "#20140c", estilo: "longo", camisa: "#efe6d4", detalhe: "#b0302a", desenho: "listras", calca: "#2b304d", sapato: "#4a2f1a", extras: "bandana:#b0302a,tapaolho:#111,barba:#20140c" }),
    R("Mago", { pele: P.clara, cabelo: "#d6d6d6", estilo: "longo", camisa: "#4a2c7a", detalhe: "#e9c54b", desenho: "estampa", manga: "longa", calca: "#34215a", sapato: "#24183f", extras: "cartola:#4a2c7a,barba:#ececec" }),
    R("Fazendeira", { pele: P.clara, cabelo: "#b07a33", estilo: "longo", camisa: "#c24a3a", detalhe: "#f1e2b4", desenho: "botoes", calca: "#3f6aa8", sapato: "#5a3a1f", extras: "chapeu:#d9b86a" }),
    R("Astronauta", { camisa: "#f1f1f1", detalhe: "#e3672a", desenho: "estampa", manga: "longa", calca: "#e6e6e6", sapato: "#b8bcc4", extras: "astronauta:#f1f1f1,luvas:#dcdcdc" }),
    R("Zumbi", { pele: "#6c9c5a", cabelo: "#2f3b2a", olhos: "#111", camisa: "#3d88a5", detalhe: "#2a5f78", desenho: "nenhum", calca: "#3c3a78", sapato: "#2a2a2a" }),
    R("Esqueleto", { pele: "#d8d8d8", cabelo: "", estilo: "careca", olhos: "#222", camisa: "#cfcfcf", detalhe: "#8f8f8f", desenho: "listras", manga: "nenhuma", calca: "#bdbdbd", sapato: "#9a9a9a" }),
    R("Médica", { pele: P.morena, cabelo: "#1f1611", estilo: "coque", camisa: "#f5f5f5", detalhe: "#3fa86b", desenho: "botoes", manga: "longa", calca: "#2f5f8f", sapato: "#ddd", extras: "oculos:#444" }),
    R("Chef", { pele: P.clara, cabelo: "#3a2a1a", camisa: "#fafafa", detalhe: "#c9c9c9", desenho: "botoes", manga: "longa", calca: "#34343e", sapato: "#222", extras: "cartola:#fafafa,bigode:#3a2a1a" }),
    R("Exploradora", { pele: P.media, cabelo: "#4a2f1a", estilo: "longo", camisa: "#b89a5a", detalhe: "#6b4a22", desenho: "cinto", calca: "#6b5a3a", sapato: "#4a3a22", perna: "bermuda", extras: "chapeu:#9a7a3a" }),
    R("Hacker neon", { pele: P.clara, cabelo: "#e24aa6", estilo: "moicano", camisa: "#1d1d38", detalhe: "#2ef0e0", desenho: "ziper", manga: "longa", calca: "#262650", sapato: "#111", extras: "oculos:#2ef0e0" }),
    R("Bombeiro", { pele: P.media, camisa: "#b5352a", detalhe: "#f0d23a", desenho: "listras", manga: "longa", calca: "#b5352a", sapato: "#222", extras: "capacete:#d4382c,luvas:#3a3a3a" }),
    R("Policial", { pele: P.escura, cabelo: "#111", camisa: "#2a3f6e", detalhe: "#e8c84a", desenho: "botoes", calca: "#1d2a4a", sapato: "#111", extras: "bone:#1d2a4a" }),
    R("Rei", { pele: P.clara, cabelo: "#8a5a2b", camisa: "#a3232f", detalhe: "#f2d04b", desenho: "gola", manga: "longa", calca: "#6a1520", sapato: "#3a2a1a", extras: "coroa:#f2c230,barba:#8a5a2b" }),
    R("Rainha", { pele: P.morena, cabelo: "#2b1a10", estilo: "longo", camisa: "#5b2a8a", detalhe: "#f2d04b", desenho: "gola", manga: "longa", calca: "#5b2a8a", sapato: "#2a1840", perna: "saia", extras: "coroa:#f2c230" }),
    R("Vampiro", { pele: "#e8e3df", cabelo: "#111", estilo: "franja", olhos: "#b21d1d", camisa: "#1a1a1a", detalhe: "#9b1b1b", desenho: "colete", manga: "longa", calca: "#111", sapato: "#000" }),
    R("Fantasma", { pele: "#eef2f7", cabelo: "", estilo: "careca", olhos: "#1b1b1b", camisa: "#eef2f7", detalhe: "#cfd6df", desenho: "nenhum", manga: "nenhuma", calca: "#e3e8ef", sapato: "#d3dae3" }),
    R("Goleiro", { pele: P.morena, cabelo: "#151515", camisa: "#f6d21c", detalhe: "#1f8a3c", desenho: "gola", calca: "#1d4fa3", sapato: "#fafafa", perna: "bermuda", extras: "luvas:#ffffff" }),
    R("Surfista", { pele: P.morena, cabelo: "#e6c46a", estilo: "longo", camisa: "#2bb5c9", detalhe: "#f5f5f5", desenho: "estampa", manga: "nenhuma", calca: "#f07b2c", sapato: P.morena, perna: "bermuda" }),
    R("Capoeirista", { pele: P.negra, cabelo: "#111", estilo: "careca", camisa: "#f5f5f5", detalhe: "#1f8a3c", desenho: "cinto", manga: "nenhuma", calca: "#f5f5f5", sapato: P.negra }),
    R("Gaúcho", { pele: P.clara, cabelo: "#4a2f1a", camisa: "#f0ebe0", detalhe: "#b0302a", desenho: "gola", manga: "longa", calca: "#4a3a2a", sapato: "#2a1d12", extras: "chapeu:#2a1d12,bigode:#4a2f1a" }),
    R("Cangaceiro", { pele: P.morena, cabelo: "#1a120b", camisa: "#a9875a", detalhe: "#e2c14b", desenho: "estampa", manga: "longa", calca: "#7a5f3e", sapato: "#3a2a1a", extras: "chapeu:#6b4a2a,barba:#1a120b" }),
    R("Pescador", { pele: P.media, cabelo: "#5a4030", camisa: "#e4d23f", detalhe: "#3a3a3a", desenho: "ziper", manga: "longa", calca: "#2e4a6b", sapato: "#3a3a3a", extras: "bone:#e4d23f,barba:#5a4030" }),
    R("Lenhador", { pele: P.clara, cabelo: "#6b2f1a", camisa: "#a8282a", detalhe: "#2a2a2a", desenho: "listras", manga: "longa", calca: "#2f4a6a", sapato: "#3a2a1a", extras: "barba:#6b2f1a,bone:#a8282a" }),
    R("Mineradora", { pele: P.escura, cabelo: "#111", estilo: "coque", camisa: "#e28b2a", detalhe: "#f5f5f5", desenho: "listras", manga: "longa", calca: "#3a3f4a", sapato: "#2a2a2a", extras: "capacete:#f0c22a" }),
    R("Cientista", { pele: P.clara, cabelo: "#d8d8d8", estilo: "moicano", camisa: "#f5f5f5", detalhe: "#4a8fd8", desenho: "botoes", manga: "longa", calca: "#4a4a55", sapato: "#222", extras: "oculos:#4a8fd8" }),
    R("Professora", { pele: P.media, cabelo: "#5a3520", estilo: "coque", camisa: "#3f7a5a", detalhe: "#f5f5f5", desenho: "gola", manga: "longa", calca: "#2e3a55", sapato: "#3b2b20", perna: "saia", extras: "oculos:#222" }),
    R("Estudante", { pele: P.morena, cabelo: "#1f1611", estilo: "franja", camisa: "#f5f5f5", detalhe: "#2a5fae", desenho: "estampa", calca: "#2a5fae", sapato: "#f5f5f5" }),
    R("Skatista", { pele: P.clara, cabelo: "#d2a24a", estilo: "franja", camisa: "#2a2a2a", detalhe: "#f05a2a", desenho: "estampa", calca: "#5a6a7a", sapato: "#f5f5f5", perna: "bermuda", extras: "bone:#f05a2a" }),
    R("Gamer", { pele: P.media, cabelo: "#2a1d12", camisa: "#3b2a6a", detalhe: "#5cff7a", desenho: "estampa", manga: "longa", calca: "#202030", sapato: "#111", extras: "capuz:#3b2a6a" }),
    R("DJ", { pele: P.negra, cabelo: "#111", estilo: "careca", camisa: "#111", detalhe: "#ff3fd0", desenho: "listras", calca: "#222", sapato: "#ff3fd0", extras: "oculos:#ff3fd0" }),
    R("Detetive", { pele: P.clara, cabelo: "#5a3a1a", camisa: "#a3824f", detalhe: "#5a4530", desenho: "gravata", manga: "longa", calca: "#5a4530", sapato: "#2a1d12", extras: "cartola:#6b5235" }),
    R("Soldado", { pele: P.media, camisa: "#556b2f", detalhe: "#3a4a20", desenho: "camuflado", manga: "longa", calca: "#4a5a2a", sapato: "#2a2a1a", extras: "capacete:#556b2f" }),
    R("Marinheiro", { pele: P.clara, cabelo: "#2a1d12", camisa: "#fafafa", detalhe: "#1d3a7a", desenho: "gola", calca: "#1d3a7a", sapato: "#111", extras: "bone:#fafafa" }),
    R("Piloto", { pele: P.media, cabelo: "#3a2a1a", camisa: "#7a5a3a", detalhe: "#d9c08a", desenho: "ziper", manga: "longa", calca: "#4a5a3a", sapato: "#2a1d12", extras: "capacete:#6b4a2a,oculos:#9ad0ff" }),
    R("Agente secreto", { pele: P.escura, cabelo: "#111", camisa: "#111", detalhe: "#fafafa", desenho: "gravata", manga: "longa", calca: "#111", sapato: "#000", extras: "oculos:#111" }),
    R("Princesa", { pele: P.clara, cabelo: "#e8c25a", estilo: "longo", olhos: "#3a8a5a", camisa: "#f08ac0", detalhe: "#fff3a0", desenho: "gola", calca: "#f08ac0", sapato: "#f5f5f5", perna: "saia", extras: "coroa:#f2c230" }),
    R("Bruxa", { pele: "#9ccf7a", cabelo: "#2a2a2a", estilo: "longo", olhos: "#d63a3a", camisa: "#2a1f3a", detalhe: "#8a3ad6", desenho: "cinto", manga: "longa", calca: "#2a1f3a", sapato: "#111", perna: "saia", extras: "cartola:#2a1f3a" }),
    R("Elfo", { pele: P.clara, cabelo: "#f0e2a0", estilo: "longo", olhos: "#3a9a5a", camisa: "#2f7a3a", detalhe: "#a07a3a", desenho: "cinto", manga: "longa", calca: "#5a4a2a", sapato: "#3a2a1a", extras: "orelhas:" + P.clara }),
    R("Ferreiro", { pele: P.media, cabelo: "#a33a1a", camisa: "#5a4a3a", detalhe: "#2a2a2a", desenho: "colete", manga: "nenhuma", calca: "#3a3a3a", sapato: "#222", extras: "barba:#a33a1a,luvas:#3a2a1a" }),
    R("Viking", { pele: P.clara, cabelo: "#d6a24a", estilo: "longo", camisa: "#6b4a2a", detalhe: "#a8a8a8", desenho: "cinto", manga: "longa", calca: "#4a3a2a", sapato: "#2a1d12", extras: "capacete:#9aa2ad,chifres:#f0e6d0,barba:#d6a24a" }),
    R("Samurai", { pele: P.clara, cabelo: "#111", estilo: "coque", camisa: "#8a1f1f", detalhe: "#d9b84a", desenho: "colete", manga: "longa", calca: "#2a2a2a", sapato: "#111" }),
    R("Cowboy", { pele: P.media, cabelo: "#6b4a2a", camisa: "#c9763a", detalhe: "#f5f5f5", desenho: "botoes", manga: "longa", calca: "#3a5a8a", sapato: "#5a3a1f", extras: "chapeu:#8a5a2a,bandana:#b0302a" }),
    R("Mergulhador", { pele: P.morena, camisa: "#1a1a1a", detalhe: "#f0c22a", desenho: "ziper", manga: "longa", calca: "#1a1a1a", sapato: "#f0c22a", extras: "mascara:#4ac0ff" }),
    R("Papai Noel", { pele: P.clara, cabelo: "#f5f5f5", camisa: "#c8202a", detalhe: "#f5f5f5", desenho: "cinto", manga: "longa", calca: "#c8202a", sapato: "#111", extras: "capuz:#c8202a,barba:#f5f5f5" }),
    R("Palhaço", { pele: "#f7efe6", cabelo: "#f0742a", estilo: "longo", olhos: "#2a7ad6", camisa: "#f0d23a", detalhe: "#d6302a", desenho: "botoes", manga: "longa", calca: "#2a7ad6", sapato: "#d6302a", extras: "bigode:#d6302a" }),
    R("Super-herói", { pele: P.media, cabelo: "#111", camisa: "#1d4fd6", detalhe: "#f0c22a", desenho: "estampa", manga: "longa", calca: "#1d4fd6", sapato: "#c8202a", extras: "mascara:#c8202a,luvas:#c8202a" }),
    R("Carteira", { pele: P.escura, cabelo: "#1f1611", estilo: "coque", camisa: "#f0c22a", detalhe: "#1d4fa3", desenho: "gola", calca: "#1d4fa3", sapato: "#222", extras: "bone:#1d4fa3" })
  ];

  // ---------- cores ----------
  function rgb(cor) {
    const c = document.createElement("canvas").getContext("2d");
    c.fillStyle = cor; const h = c.fillStyle;
    if (h[0] === "#") return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), 255];
    const m = h.match(/[\d.]+/g).map(Number);
    return [m[0], m[1], m[2], Math.round((m[3] ?? 1) * 255)];
  }
  const cache = {};
  const cor = (c) => cache[c] || (cache[c] = rgb(c));
  const mudar = (c, d) => { const [r, g, b, a] = cor(c); const f = (v) => Math.max(0, Math.min(255, v + d)); return [f(r), f(g), f(b), a]; };
  const hexDe = (a) => "#" + a.slice(0, 3).map((v) => v.toString(16).padStart(2, "0")).join("");
  // "ruído" fixo por pixel, para o tecido e a pele não ficarem chapados
  const ruido = (x, y) => { let h = (x * 374761393 + y * 668265263) >>> 0; h = (h ^ (h >>> 13)) * 1274126177 >>> 0; return (h & 255) / 255; };

  // ---------- caixas no formato de skin ----------
  // Uma caixa (w, h, d) começa em (ox, oy) no arquivo. Para cada pixel chamamos
  // pintar(face, x, y), com y contado de cima da peça e x da esquerda da face.
  function caixa(img, ox, oy, w, h, d, pintar) {
    const faces = [
      ["dir", ox, oy + d, d, h], ["frente", ox + d, oy + d, w, h], ["esq", ox + d + w, oy + d, d, h],
      ["costas", ox + 2 * d + w, oy + d, w, h], ["topo", ox + d, oy, w, d], ["base", ox + d + w, oy, w, d]
    ];
    for (const [face, fx, fy, fw, fh] of faces)
      for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
        const c = pintar(face, x, y, fw, fh);
        if (!c) continue;
        const i = ((fy + y) * 64 + fx + x) * 4;
        img.data[i] = c[0]; img.data[i + 1] = c[1]; img.data[i + 2] = c[2]; img.data[i + 3] = c[3];
      }
  }

  function gerar(r) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 64;
    const g = cv.getContext("2d");
    const img = g.createImageData(64, 64);
    const ex = {};
    String(r.extras || "").split(",").filter(Boolean).forEach((p) => { const [k, v] = p.split(":"); ex[k] = v; });
    const tex = (c, x, y, forca = 10) => c ? mudar(c, Math.round((ruido(x, y) - .5) * forca)) : null;
    const pele = (x, y) => tex(r.pele, x, y, 8);

    // ---- cabeça ----
    const cab = r.cabelo && r.estilo !== "careca" ? r.cabelo : null;
    caixa(img, 0, 0, 8, 8, 8, (f, x, y) => {
      if (cab) {
        if (f === "topo") return tex(cab, x, y, 14);
        if (r.estilo === "moicano") { if ((f === "frente" || f === "costas") && x >= 3 && x <= 4 && y < 3) return tex(cab, x, y, 14); }
        else {
          const longo = r.estilo === "longo", coque = r.estilo === "coque";
          if (f === "costas" && y < (longo ? 8 : coque ? 5 : 4)) return tex(cab, x, y, 14);
          if (f === "costas" && coque && y >= 5 && y <= 6 && x >= 3 && x <= 4) return tex(hexDe(mudar(cab, -20)), x, y);
          if ((f === "dir" || f === "esq") && (y < 3 || (longo && ((f === "dir" ? x < 5 : x > 2) || y < 8)) )) return tex(cab, x, y, 14);
          if (f === "frente" && (y < (r.estilo === "franja" ? 3 : 1) || (y < 2 && (x < 2 || x > 5)) || (longo && (x === 0 || x === 7)))) return tex(cab, x, y, 14);
        }
      }
      if (f === "frente") {
        if (y === 4 && (x === 1 || x === 6)) return cor("#ffffff");
        if (y === 4 && (x === 2 || x === 5)) return cor(r.olhos);
        if (y === 3 && x >= 1 && x <= 6 && x !== 3 && x !== 4 && cab) return mudar(r.pele, -28);   // sobrancelha
        if (y === 6 && (x === 3 || x === 4)) return mudar(r.pele, -45);                           // boca
        if (y === 5 && (x === 3 || x === 4)) return mudar(r.pele, -14);                           // nariz
        if (ex.barba && y >= 5 && !(y === 6 && (x === 3 || x === 4))) return tex(ex.barba, x, y, 12);
        if (ex.barba && y === 6 && (x === 3 || x === 4)) return mudar(r.pele, -45);
        if (ex.bigode && y === 5 && x >= 2 && x <= 5) return tex(ex.bigode, x, y);
      }
      if (ex.barba && (f === "dir" || f === "esq") && y >= 5 && (f === "dir" ? x >= 5 : x <= 2)) return tex(ex.barba, x, y, 12);
      if (f === "base") return mudar(r.pele, -20);
      return pele(x, y);
    });

    // ---- corpo ----
    caixa(img, 16, 16, 8, 12, 4, (f, x, y) => {
      if (f === "base") return tex(r.calca, x, y);
      const c = r.camisa, d = r.detalhe;
      if (f === "topo") return r.manga === "nenhuma" && (x < 2 || x > 5) ? pele(x, y) : tex(c, x, y);
      if (y === 11) return tex(r.calca, x, y);
      if (f === "frente") {
        switch (r.desenho) {
          case "gola": if (y === 0 && x >= 2 && x <= 5 || y === 1 && (x === 3 || x === 4)) return tex(d, x, y); break;
          case "ziper": if (x === 3 || x === 4) return tex(y % 2 ? d : hexDe(mudar(d, -30)), x, y, 4); break;
          case "botoes": if ((x === 3 || x === 4) && y % 3 === 1) return cor(d); if (x === 4 && y % 3 !== 1) return mudar(c, -18); break;
          case "estampa": if (y >= 3 && y <= 6 && x >= 2 && x <= 5 && !((y === 3 || y === 6) && (x === 2 || x === 5))) return tex(d, x, y, 6); break;
          case "cinto": if (y === 9) return x === 3 || x === 4 ? cor("#d9b84a") : tex(d, x, y); break;
          case "colete": if (x <= 1 || x >= 6) return tex(d, x, y); break;
          case "gravata": if (y === 0 && x >= 2 && x <= 5) return cor("#fafafa"); if ((x === 3 || x === 4) && y >= 1 && y <= 8) return tex(d === "#fafafa" ? "#b0302a" : d, x, y, 6); break;
          case "cruz": if ((x >= 3 && x <= 4 && y >= 2 && y <= 7) || (y >= 4 && y <= 5 && x >= 1 && x <= 6)) return tex(d, x, y, 6); break;
          case "faixa": if (y === 7 || y === 8) return tex(d, x, y); break;
        }
      }
      if (r.desenho === "listras" && y % 3 === 2) return tex(d, x, y, 6);
      if (r.desenho === "camuflado" && ruido(x * 3 + (f.length), y * 5) > .62) return tex(d, x, y);
      if (r.desenho === "cinto" && y === 9) return tex(d, x, y);
      return tex(c, x, y);
    });

    // ---- braços (direito 40,16 · esquerdo 32,48) ----
    const braco = (f, x, y) => {
      if (f === "base") return ex.luvas ? tex(ex.luvas, x, y) : mudar(r.pele, -15);
      if (y >= 10 && ex.luvas) return tex(ex.luvas, x, y);
      const ate = r.manga === "longa" ? 10 : r.manga === "curta" ? 4 : 0;
      if (f === "topo") return ate ? tex(r.camisa, x, y) : pele(x, y);
      if (y < ate) {
        if (r.desenho === "listras" && y % 3 === 2) return tex(r.detalhe, x, y, 6);
        if (r.desenho === "camuflado" && ruido(x * 7, y * 3) > .62) return tex(r.detalhe, x, y);
        return tex(r.camisa, x, y);
      }
      if (y === ate && ate && ate < 10) return mudar(r.camisa, -25);
      return pele(x, y);
    };
    caixa(img, 40, 16, 4, 12, 4, braco);
    caixa(img, 32, 48, 4, 12, 4, braco);

    // ---- pernas (direita 0,16 · esquerda 16,48) ----
    const perna = (f, x, y) => {
      if (f === "base") return tex(r.sapato, x, y, 6);
      if (f === "topo") return tex(r.calca, x, y);
      if (y >= 10) return tex(r.sapato, x, y, 6);
      const ate = r.perna === "bermuda" ? 5 : r.perna === "saia" ? 4 : 10;
      if (y < ate) return tex(r.calca, x, y);
      return pele(x, y);
    };
    caixa(img, 0, 16, 4, 12, 4, perna);
    caixa(img, 16, 48, 4, 12, 4, perna);

    // ---- camada de cima da cabeça (chapéus, óculos…) em 32,0 ----
    caixa(img, 32, 0, 8, 8, 8, (f, x, y) => {
      let c = null;
      const lado = f === "dir" || f === "esq";
      for (const [k, v] of Object.entries(ex)) {
        if (k === "chapeu" && (f === "topo" || (!lado && f !== "base" && y < 2) || (lado && y < 2))) c = tex(v, x, y);
        if (k === "chapeu" && f !== "topo" && f !== "base" && y === 2) c = mudar(v, -30);
        if (k === "cartola" && (f === "topo" || (f !== "base" && y < 3))) c = y === 2 && f !== "topo" ? mudar(v, -35) : tex(v, x, y);
        if (k === "bone" && (f === "topo" || (f !== "base" && y < 2))) c = tex(v, x, y);
        if (k === "bone" && f === "frente" && y === 2) c = mudar(v, -30);
        if (k === "capacete" && f !== "base" && !(f === "frente" && y >= 3 && y <= 5 && x >= 1 && x <= 6) && (f === "topo" || y < 6)) c = tex(v, x, y, 14);
        if (k === "capuz" && f !== "base" && (f === "topo" || f === "costas" || lado || (f === "frente" && (y < 2 || x === 0 || x === 7)))) c = tex(v, x, y);
        if (k === "ninja" && f !== "base" && !(f === "frente" && (y === 3 || y === 4))) c = tex(v, x, y);
        if (k === "astronauta" && f !== "base") c = f === "frente" && y >= 2 && y <= 6 && x >= 1 && x <= 6 ? [120, 190, 255, 90] : tex(v, x, y, 6);
        if (k === "oculos" && f === "frente" && y === 4 && x >= 1 && x <= 6) c = x === 3 || x === 4 ? mudar(v, -40) : cor(v);
        if (k === "oculos" && lado && y === 4) c = mudar(v, -40);
        if (k === "mascara" && f === "frente" && y === 4 && x >= 0 && x <= 7 && x !== 2 && x !== 5) c = cor(v);
        if (k === "mascara" && lado && y === 4) c = cor(v);
        if (k === "tapaolho" && f === "frente" && ((y === 4 && (x === 1 || x === 2)) || (y === 3 && x >= 3))) c = cor(v);
        if (k === "tapaolho" && lado && y === 3) c = cor(v);
        if (k === "bandana" && f !== "base" && f !== "topo" && (y === 1 || (f === "costas" && y === 2 && (x === 3 || x === 4)))) c = tex(v, x, y);
        if (k === "bandana" && f === "topo") c = tex(v, x, y);
        if (k === "coroa" && f !== "base" && f !== "topo" && (y === 1 || (y === 0 && x % 2 === 0))) c = (x + y) % 3 === 0 ? cor("#e23a4a") : tex(v, x, y, 16);
        if (k === "chifres" && f === "frente" && y < 2 && (x === 0 || x === 7)) c = cor(v);
        if (k === "chifres" && lado && y < 3 && (f === "dir" ? x > 5 : x < 2)) c = cor(v);
        if (k === "orelhas" && lado && y >= 3 && y <= 4 && (f === "dir" ? x === 4 : x === 3)) c = mudar(v, -10);
      }
      return c;
    });

    g.putImageData(img, 0, 0);
    return cv;
  }

  // ---------- skins de fora (PNG do jogador) ----------
  // Skins antigas têm 64x32: o lado esquerdo copia o direito, espelhado.
  function normalizar(src) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.drawImage(src, 0, 0);
    if ((src.naturalHeight || src.height) === 32) {
      const espelhar = (ox, oy, dx, dy) => {
        // copia uma caixa 4x12x4 trocando as faces direita/esquerda e espelhando cada face
        const faces = [[0, 4, 4, 12, 8, 4], [4, 4, 4, 12, 4, 4], [8, 4, 4, 12, 0, 4], [12, 4, 4, 12, 12, 4], [4, 0, 4, 4, 4, 0], [8, 0, 4, 4, 8, 0]];
        for (const [sx, sy, w, h, tx, ty] of faces) {
          g.save(); g.translate(dx + tx + w, dy + ty); g.scale(-1, 1);
          g.drawImage(c, ox + sx, oy + sy, w, h, 0, 0, w, h); g.restore();
        }
      };
      espelhar(0, 16, 16, 48);   // perna
      espelhar(40, 16, 32, 48);  // braço
      // nas skins antigas, uma camada do chapéu toda opaca quer dizer "sem chapéu"
      const chapeu = g.getImageData(32, 0, 32, 16).data;
      let opaca = true;
      for (let i = 3; i < chapeu.length; i += 4) if (chapeu[i] < 128) { opaca = false; break; }
      if (opaca) g.clearRect(32, 0, 32, 16);
    }
    return c;
  }

  // ---------- desenho 2D (frente ou costas) ----------
  // Monta um bonequinho 16x32 a partir do arquivo da skin.
  function frente(skin, alvo, costas) {
    const g = alvo.getContext("2d");
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, alvo.width, alvo.height);
    const k = alvo.width / 16;
    const pecas = costas
      ? [[24, 8, 8, 8, 4, 0], [32, 20, 8, 12, 4, 8], [44, 52, 4, 12, 0, 8], [52, 20, 4, 12, 12, 8], [12, 20, 4, 12, 8, 20], [28, 52, 4, 12, 4, 20], [56, 8, 8, 8, 4, 0], [32, 36, 8, 12, 4, 8], [60, 52, 4, 12, 0, 8], [52, 36, 4, 12, 12, 8], [12, 36, 4, 12, 8, 20], [12, 52, 4, 12, 4, 20]]
      : [[8, 8, 8, 8, 4, 0], [20, 20, 8, 12, 4, 8], [44, 20, 4, 12, 0, 8], [36, 52, 4, 12, 12, 8], [4, 20, 4, 12, 4, 20], [20, 52, 4, 12, 8, 20], [40, 8, 8, 8, 4, 0], [20, 36, 8, 12, 4, 8], [44, 36, 4, 12, 0, 8], [52, 52, 4, 12, 12, 8], [4, 36, 4, 12, 4, 20], [4, 52, 4, 12, 8, 20]];
    for (const [sx, sy, w, h, dx, dy] of pecas) g.drawImage(skin, sx, sy, w, h, dx * k, dy * k, w * k, h * k);
  }

  window.BlocarioSkins = { lista, gerar, normalizar, frente };
})();
