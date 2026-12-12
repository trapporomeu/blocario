// Visor 3D de skin, feito só com HTML e CSS 3D (sem bibliotecas).
// Cada parte do boneco é uma caixa de 6 faces; cada face é um <canvas> pequeno
// recortado do arquivo da skin e ampliado sem borrar (pixelado).
//
// const v = BlocarioVisor3D(elemento); v.mostrar(canvasDaSkin); v.andar(true/false)
(function () {
  // [nome, largura, altura, profundidade, centro x/y/z, UV da base, UV da camada de cima, giro em volta do topo?]
  const PARTES = [
    ["cabeca", 8, 8, 8, 0, -10, 0, [0, 0], [32, 0], false],
    ["corpo", 8, 12, 4, 0, 0, 0, [16, 16], [16, 32], false],
    ["bracoDir", 4, 12, 4, -6, 0, 0, [40, 16], [40, 32], true],
    ["bracoEsq", 4, 12, 4, 6, 0, 0, [32, 48], [48, 48], true],
    ["pernaDir", 4, 12, 4, -2, 12, 0, [0, 16], [0, 32], true],
    ["pernaEsq", 4, 12, 4, 2, 12, 0, [16, 48], [0, 48], true]
  ];
  // luz fixa: o topo é mais claro, as laterais e as costas mais escuras
  const LUZ = { frente: 1, topo: 1.12, dir: .82, esq: .82, costas: .7, base: .6 };

  window.BlocarioVisor3D = function (palco) {
    palco.classList.add("v3d");
    const cena = document.createElement("div");
    cena.className = "v3d-cena";
    const boneco = document.createElement("div");
    boneco.className = "v3d-boneco";
    cena.appendChild(boneco);
    palco.appendChild(cena);

    const faces = [];        // { el (canvas), uv: [sx, sy, w, h] }
    const pivos = {};

    function face(nome, w, h, transformacao, sx, sy, k) {
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.className = "v3d-face";
      c.style.width = w * k + "em"; c.style.height = h * k + "em";
      c.style.marginLeft = -w * k / 2 + "em"; c.style.marginTop = -h * k / 2 + "em";
      c.style.transform = transformacao;
      c.style.filter = `brightness(${LUZ[nome]})`;
      faces.push({ el: c, uv: [sx, sy, w, h] });
      return c;
    }

    // caixa com as 6 faces, usando o mesmo desenho de UV do formato de skin
    function caixa(w, h, d, ux, uy, k) {
      const el = document.createElement("div");
      el.className = "v3d-caixa";
      const W = w * k / 2, H = h * k / 2, D = d * k / 2;
      el.append(
        face("frente", w, h, `translateZ(${D}em)`, ux + d, uy + d, k),
        face("costas", w, h, `rotateY(180deg) translateZ(${D}em)`, ux + 2 * d + w, uy + d, k),
        face("dir", d, h, `rotateY(-90deg) translateZ(${W}em)`, ux, uy + d, k),
        face("esq", d, h, `rotateY(90deg) translateZ(${W}em)`, ux + d + w, uy + d, k),
        face("topo", w, d, `rotateX(90deg) translateZ(${H}em)`, ux + d, uy, k),
        face("base", w, d, `rotateX(-90deg) translateZ(${H}em)`, ux + d + w, uy, k)
      );
      return el;
    }

    for (const [nome, w, h, d, cx, cy, cz, base, cima, giraNoTopo] of PARTES) {
      // o pivô fica no ombro/quadril para braços e pernas poderem balançar
      const pivo = document.createElement("div");
      pivo.className = "v3d-pivo";
      const py = giraNoTopo ? cy - h / 2 : cy;
      pivo.style.transform = `translate3d(${cx}em, ${py}em, ${cz}em)`;
      const peca = document.createElement("div");
      peca.className = "v3d-pivo";
      peca.style.transform = `translateY(${giraNoTopo ? h / 2 : 0}em)`;
      const escala = nome === "cabeca" ? 9 / 8 : 1.0625;   // camada de cima um pouco maior
      peca.append(caixa(w, h, d, base[0], base[1], 1), caixa(w, h, d, cima[0], cima[1], escala));
      pivo.appendChild(peca);
      boneco.appendChild(pivo);
      pivos[nome] = { el: pivo, base: pivo.style.transform };
    }

    // ---------- girar com o mouse / dedo ----------
    let rx = -12, ry = 35, auto = true, andando = false, t0 = performance.now(), arrasto = null, ligado = true;
    palco.addEventListener("pointerdown", (e) => { arrasto = { x: e.clientX, y: e.clientY }; auto = false; palco.setPointerCapture(e.pointerId); palco.classList.add("arrastando"); });
    palco.addEventListener("pointermove", (e) => {
      if (!arrasto) return;
      ry += (e.clientX - arrasto.x) * .55;
      rx = Math.max(-75, Math.min(75, rx - (e.clientY - arrasto.y) * .55));
      arrasto = { x: e.clientX, y: e.clientY };
    });
    const soltar = () => { arrasto = null; palco.classList.remove("arrastando"); };
    palco.addEventListener("pointerup", soltar);
    palco.addEventListener("pointercancel", soltar);

    function quadro(t) {
      if (!ligado) return;
      if (auto && !arrasto) ry += .35;
      boneco.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      const a = andando ? Math.sin((t - t0) / 260) * 32 : 0;
      for (const [nome, sinal] of [["bracoDir", 1], ["bracoEsq", -1], ["pernaDir", -1], ["pernaEsq", 1]])
        pivos[nome].el.style.transform = `${pivos[nome].base} rotateX(${a * sinal}deg)`;
      pivos.cabeca.el.style.transform = `${pivos.cabeca.base} rotateY(${andando ? Math.sin((t - t0) / 900) * 12 : 0}deg)`;
      requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);

    return {
      mostrar(skin) {
        for (const { el, uv } of faces) {
          const g = el.getContext("2d");
          g.imageSmoothingEnabled = false;
          g.clearRect(0, 0, el.width, el.height);
          g.drawImage(skin, uv[0], uv[1], uv[2], uv[3], 0, 0, uv[2], uv[3]);
        }
      },
      andar(sim) { andando = sim; t0 = performance.now(); },
      girar(sim) { auto = sim; },
      reiniciar() { rx = -12; ry = 35; auto = true; },
      desligar() { ligado = false; }
    };
  };
})();
