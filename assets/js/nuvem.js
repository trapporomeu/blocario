// Backup dos mundos do Eaglercraft.
// O jogo guarda os mundos no IndexedDB do navegador (banco "worlds", definido em
// eaglercraftXOpts.worldsDB). Como o jogo roda no mesmo domínio do site, esta
// página consegue ler e regravar esses bancos inteiros.
//
// Formato do pacote (antes de compactar com gzip):
//   [4 bytes: tamanho do cabeçalho][cabeçalho JSON][binário 0][binário 1]...
// Valores binários (ArrayBuffer, Uint8Array, Blob...) vão para fora do JSON.
(function () {
  const PARTE = 2.5 * 1024 * 1024;     // bytes por parte enviada

  const req = (r) => new Promise((ok, erro) => { r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
  const fim = (tx) => new Promise((ok, erro) => { tx.oncomplete = ok; tx.onerror = () => erro(tx.error); tx.onabort = () => erro(tx.error); });

  async function listarBancos(filtro) {
    if (!indexedDB.databases) throw new Error("Este navegador não permite listar os mundos (atualize o navegador).");
    const todos = await indexedDB.databases();
    return todos.filter((d) => d.name && filtro.test(d.name));
  }

  // ---------- codificação de valores ----------
  const TIPOS = ["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array",
    "Uint32Array", "Float32Array", "Float64Array", "BigInt64Array", "BigUint64Array", "DataView"];

  async function codificar(v, bins) {
    if (v === null || typeof v === "boolean" || typeof v === "string") return v;
    if (v === undefined) return { $u: 1 };
    if (typeof v === "number") return Number.isFinite(v) ? v : { $n: String(v) };
    if (typeof v === "bigint") return { $bi: v.toString() };
    if (v instanceof ArrayBuffer) { bins.push(new Uint8Array(v)); return { $ab: bins.length - 1 }; }
    if (ArrayBuffer.isView(v)) {
      bins.push(new Uint8Array(v.buffer, v.byteOffset, v.byteLength).slice());
      return { $ta: v.constructor.name, i: bins.length - 1 };
    }
    if (v instanceof Blob) {
      bins.push(new Uint8Array(await v.arrayBuffer()));
      return { $blob: v.type || "", i: bins.length - 1 };
    }
    if (v instanceof Date) return { $d: v.toISOString() };
    if (Array.isArray(v)) { const a = []; for (const x of v) a.push(await codificar(x, bins)); return a; }
    if (typeof v === "object") {
      const o = {};
      for (const k of Object.keys(v)) o[k] = await codificar(v[k], bins);
      return Object.keys(o).some((k) => k.startsWith("$")) ? { $o: o } : o;
    }
    return null;
  }

  function decodificar(v, bins) {
    if (v === null || typeof v !== "object") return v;
    if (Array.isArray(v)) return v.map((x) => decodificar(x, bins));
    if ("$u" in v) return undefined;
    if ("$n" in v) return Number(v.$n);
    if ("$bi" in v) return BigInt(v.$bi);
    if ("$ab" in v) return bins[v.$ab].slice().buffer;
    if ("$ta" in v) {
      const b = bins[v.i].slice().buffer;
      if (v.$ta === "DataView") return new DataView(b);
      const C = TIPOS.includes(v.$ta) ? window[v.$ta] : Uint8Array;
      return new C(b);
    }
    if ("$blob" in v) return new Blob([bins[v.i]], { type: v.$blob });
    if ("$d" in v) return new Date(v.$d);
    const fonte = "$o" in v ? v.$o : v;
    const o = {};
    for (const k of Object.keys(fonte)) o[k] = decodificar(fonte[k], bins);
    return o;
  }

  // ---------- exportar / importar ----------
  async function exportar(filtro) {
    const bancos = await listarBancos(filtro);
    const bins = [];
    const cab = { formato: "blocario-idb", versao: 1, criado: new Date().toISOString(), bancos: [] };
    let registros = 0;
    for (const info of bancos) {
      const db = await req(indexedDB.open(info.name));
      const banco = { nome: db.name, versao: db.version, stores: [] };
      for (const nome of db.objectStoreNames) {
        const tx = db.transaction(nome, "readonly");
        const st = tx.objectStore(nome);
        const indices = [...st.indexNames].map((n) => { const ix = st.index(n); return { nome: n, keyPath: ix.keyPath, unique: ix.unique, multiEntry: ix.multiEntry }; });
        const [chaves, valores] = await Promise.all([req(st.getAllKeys()), req(st.getAll())]);
        const linhas = [];
        for (let i = 0; i < chaves.length; i++) linhas.push([await codificar(chaves[i], bins), await codificar(valores[i], bins)]);
        registros += linhas.length;
        banco.stores.push({ nome, keyPath: st.keyPath, autoIncrement: st.autoIncrement, indices, linhas });
      }
      db.close();
      cab.bancos.push(banco);
    }
    cab.bins = bins.map((b) => b.byteLength);
    const cabBytes = new TextEncoder().encode(JSON.stringify(cab));
    const tam = new Uint8Array(4);
    new DataView(tam.buffer).setUint32(0, cabBytes.byteLength);
    const cru = new Blob([tam, cabBytes, ...bins]);
    const gz = await new Response(cru.stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
    const hash = await impressao(await cru.arrayBuffer());
    return { bytes: new Uint8Array(gz), bancos: cab.bancos.length, registros, hash };
  }

  async function lerPacote(gz) {
    const cru = new Uint8Array(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    const tam = new DataView(cru.buffer).getUint32(0);
    const cab = JSON.parse(new TextDecoder().decode(cru.subarray(4, 4 + tam)));
    if (cab.formato !== "blocario-idb") throw new Error("Arquivo de backup inválido.");
    const bins = [];
    let p = 4 + tam;
    for (const n of cab.bins) { bins.push(cru.subarray(p, p + n)); p += n; }
    return { cab, bins };
  }

  async function importar(gz, filtro) {
    const { cab, bins } = await lerPacote(gz);
    // apaga os bancos de mundos atuais (os que vão ser substituídos e os que sobraram)
    const atuais = await listarBancos(filtro);
    const nomes = new Set([...atuais.map((d) => d.name), ...cab.bancos.map((b) => b.nome)]);
    for (const nome of nomes) {
      await new Promise((ok, erro) => {
        const r = indexedDB.deleteDatabase(nome);
        r.onsuccess = ok; r.onerror = () => erro(r.error);
        r.onblocked = () => erro(new Error("Feche o jogo antes de restaurar (ele ainda está usando os mundos)."));
      });
    }
    for (const b of cab.bancos) {
      const abrir = indexedDB.open(b.nome, b.versao);
      abrir.onupgradeneeded = () => {
        const db = abrir.result;
        for (const s of b.stores) {
          const st = db.createObjectStore(s.nome, { keyPath: s.keyPath ?? undefined, autoIncrement: s.autoIncrement });
          for (const ix of s.indices) st.createIndex(ix.nome, ix.keyPath, { unique: ix.unique, multiEntry: ix.multiEntry });
        }
      };
      const db = await req(abrir);
      for (const s of b.stores) {
        if (!s.linhas.length) continue;
        const tx = db.transaction(s.nome, "readwrite");
        const st = tx.objectStore(s.nome);
        for (const [k, v] of s.linhas) {
          const valor = decodificar(v, bins);
          if (s.keyPath != null) st.put(valor); else st.put(valor, decodificar(k, bins));
        }
        await fim(tx);
      }
      db.close();
    }
    return { bancos: cab.bancos.length, nomes: cab.bancos.map((b) => b.nome), criado: cab.criado };
  }

  async function impressao(buf) {
    if (!crypto.subtle) return String(buf.byteLength);
    const h = new Uint8Array(await crypto.subtle.digest("SHA-256", buf));
    return [...h.slice(0, 12)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }

  // ---------- base64 ----------
  function paraBase64(bytes) {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function deBase64(b64) {
    const s = atob(b64);
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }

  // ---------- nuvem (API /api/saves) ----------
  async function enviar(jogo, filtro, aoProgresso = () => {}) {
    const { api } = window.Blocario;
    aoProgresso(0, "Lendo mundos…");
    const pacote = await exportar(filtro);
    const chaveHash = "blocario.nuvem.hash." + jogo;
    if (pacote.registros === 0) return { vazio: true };
    if (localStorage.getItem(chaveHash) === pacote.hash) return { semMudancas: true, ...pacote };
    const partes = Math.max(1, Math.ceil(pacote.bytes.length / PARTE));
    const { id } = await api("saves", { metodo: "POST", corpo: { acao: "iniciar", jogo, tamanho: pacote.bytes.length, partes, mundos: pacote.bancos } });
    for (let n = 0; n < partes; n++) {
      aoProgresso(n / partes, `Enviando ${n + 1}/${partes}…`);
      const dados = paraBase64(pacote.bytes.subarray(n * PARTE, (n + 1) * PARTE));
      await api("saves", { metodo: "POST", corpo: { acao: "parte", id, n, dados } });
    }
    await api("saves", { metodo: "POST", corpo: { acao: "concluir", id } });
    try { localStorage.setItem(chaveHash, pacote.hash); } catch (e) {}
    aoProgresso(1, "Salvo");
    return { id, tamanho: pacote.bytes.length, ...pacote };
  }

  async function listarNuvem(jogo) {
    return (await window.Blocario.api("saves?jogo=" + encodeURIComponent(jogo))).saves;
  }

  async function baixar(jogo, save, aoProgresso = () => {}) {
    const { api } = window.Blocario;
    const pedacos = [];
    for (let n = 0; n < save.partes; n++) {
      aoProgresso(n / save.partes, `Baixando ${n + 1}/${save.partes}…`);
      const r = await api(`saves?jogo=${encodeURIComponent(jogo)}&id=${save.id}&parte=${n}`);
      pedacos.push(deBase64(r.dados));
    }
    return new Uint8Array(await new Blob(pedacos).arrayBuffer());
  }

  async function temMundosLocais(filtro) {
    try {
      for (const info of await listarBancos(filtro)) {
        const db = await req(indexedDB.open(info.name));
        let total = 0;
        for (const nome of db.objectStoreNames) total += await req(db.transaction(nome).objectStore(nome).count());
        db.close();
        if (total > 0) return true;
      }
    } catch (e) {}
    return false;
  }

  window.BlocarioNuvem = { exportar, importar, enviar, baixar, listarNuvem, temMundosLocais, lerPacote };
})();
