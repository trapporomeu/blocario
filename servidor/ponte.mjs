// Ponte Blocário: Eaglercraft 26.x (navegador, WebSocket) <-> servidor Minecraft Java (TCP).
//
// O navegador não abre conexão TCP, então o Eaglercraft conversa por WebSocket.
// Antes do jogo, ele faz o "aperto de mão" Eagler-X (versão 5). Esta ponte:
//   1. responde esse aperto de mão;
//   2. faz o login normal (modo offline) no servidor Paper, pelo TCP;
//   3. repassa os pacotes do jogo: no WebSocket vai 1 pacote por mensagem
//      (sem o tamanho na frente); no TCP cada pacote leva o tamanho (VarInt).
// Também responde a consulta "MOTD" da lista de servidores.
//
// Implementação própria, sem dependências (WebSocket RFC 6455 incluso).
//
// Variáveis (opcionais):
//   PONTE_PORTA=8081         porta onde o navegador conecta (ws://seu-pc:8081)
//   PONTE_HOST=127.0.0.1     use 0.0.0.0 para aceitar outros PCs da sua rede
//   MC_HOST=127.0.0.1        onde está o servidor Minecraft
//   MC_PORTA=25565
//   ORIGENS=https://seusite.com,http://localhost:8417   (só esses sites; vazio = todos)
//   MAX_POR_IP=4             conexões simultâneas por IP
//   NOME="Blocário"          nome mostrado na lista de servidores
//   DEBUG=1                  mostra os pacotes do aperto de mão
import http from "node:http";
import net from "node:net";
import { createHash, randomUUID } from "node:crypto";

const PORTA = Number(process.env.PONTE_PORTA || 8081);
const HOST = process.env.PONTE_HOST || "127.0.0.1";
const MC_HOST = process.env.MC_HOST || "127.0.0.1";
const MC_PORTA = Number(process.env.MC_PORTA || 25565);
const ORIGENS = (process.env.ORIGENS || "").split(",").map((s) => s.trim()).filter(Boolean);
const MAX_POR_IP = Number(process.env.MAX_POR_IP || 4);
const NOME = process.env.NOME || "Blocário";
const DEBUG = !!process.env.DEBUG;
const MAX_MENSAGEM = 16 * 1024 * 1024;
const GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";
const UUID_SERVIDOR = randomUUID();

const porIp = new Map();
let total = 0;
const agora = () => new Date().toLocaleTimeString("pt-BR");
const log = (...a) => console.log(`[${agora()}]`, ...a);
const dbg = (...a) => DEBUG && log(...a);

// ======================= utilidades binárias =======================
function varint(n) {
  const out = [];
  n >>>= 0;
  do { let b = n & 0x7f; n >>>= 7; if (n) b |= 0x80; out.push(b); } while (n);
  return Buffer.from(out);
}
function lerVarint(buf, p) {           // -> [valor, novaPosicao] ou null se faltar byte
  let v = 0, s = 0;
  for (let i = 0; i < 5; i++) {
    if (p >= buf.length) return null;
    const b = buf[p++];
    v |= (b & 0x7f) << s;
    if (!(b & 0x80)) return [v >>> 0, p];
    s += 7;
  }
  throw new Error("VarInt grande demais");
}
const mcString = (s) => { const b = Buffer.from(s, "utf8"); return Buffer.concat([varint(b.length), b]); };
function lerMcString(buf, p) { const [n, q] = lerVarint(buf, p); return [buf.subarray(q, q + n).toString("utf8"), q + n]; }
const u8str = (s) => { const b = Buffer.from(String(s).slice(0, 255), "latin1"); return Buffer.concat([Buffer.from([b.length]), b]); };
const u16 = (n) => { const b = Buffer.alloc(2); b.writeUInt16BE(n); return b; };
const comTamanho = (pacote) => Buffer.concat([varint(pacote.length), pacote]);

// UUID "offline" (igual ao do servidor): MD5("OfflinePlayer:" + nome), versão 3
function uuidOffline(nome) {
  const h = createHash("md5").update("OfflinePlayer:" + nome, "utf8").digest();
  h[6] = (h[6] & 0x0f) | 0x30;
  h[8] = (h[8] & 0x3f) | 0x80;
  return h;
}

// Leitor simples para os pacotes do aperto de mão
class Leitor {
  constructor(b) { this.b = b; this.p = 0; }
  u8() { if (this.p >= this.b.length) throw new Error("pacote curto"); return this.b[this.p++]; }
  u16() { const v = this.b.readUInt16BE(this.p); this.p += 2; return v; }
  bytes(n) { if (this.p + n > this.b.length) throw new Error("pacote curto"); const v = this.b.subarray(this.p, this.p + n); this.p += n; return v; }
  u8str() { return this.bytes(this.u8()).toString("latin1"); }
  varint() { const r = lerVarint(this.b, this.p); if (!r) throw new Error("pacote curto"); this.p = r[1]; return r[0]; }
}

// ======================= quadros WebSocket =======================
function quadro(opcode, dados = Buffer.alloc(0)) {
  const n = dados.length;
  let cab;
  if (n < 126) { cab = Buffer.alloc(2); cab[1] = n; }
  else if (n < 65536) { cab = Buffer.alloc(4); cab[1] = 126; cab.writeUInt16BE(n, 2); }
  else { cab = Buffer.alloc(10); cab[1] = 127; cab.writeBigUInt64BE(BigInt(n), 2); }
  cab[0] = 0x80 | opcode;
  return Buffer.concat([cab, dados]);
}
function lerQuadros(buf) {
  const out = [];
  let p = 0;
  while (buf.length - p >= 2) {
    const b0 = buf[p], b1 = buf[p + 1];
    const fin = (b0 & 0x80) !== 0, opcode = b0 & 0x0f, mascarado = (b1 & 0x80) !== 0;
    let n = b1 & 0x7f, i = p + 2;
    if (n === 126) { if (buf.length - i < 2) break; n = buf.readUInt16BE(i); i += 2; }
    else if (n === 127) { if (buf.length - i < 8) break; const g = buf.readBigUInt64BE(i); if (g > BigInt(MAX_MENSAGEM)) throw new Error("quadro grande demais"); n = Number(g); i += 8; }
    if (n > MAX_MENSAGEM) throw new Error("quadro grande demais");
    if (!mascarado) throw new Error("quadro sem máscara");
    if (buf.length - i < 4 + n) break;
    const mascara = buf.subarray(i, i + 4); i += 4;
    const dados = Buffer.from(buf.subarray(i, i + n));
    for (let k = 0; k < n; k++) dados[k] ^= mascara[k & 3];
    out.push({ fin, opcode, dados });
    p = i + n;
  }
  return [out, buf.subarray(p)];
}

// ======================= consulta de status (MOTD) =======================
function statusDoServidor() {
  return new Promise((ok) => {
    const s = net.connect({ host: MC_HOST, port: MC_PORTA });
    let buf = Buffer.alloc(0), feito = false;
    const fim = (v) => { if (!feito) { feito = true; s.destroy(); ok(v); } };
    s.setTimeout(2500, () => fim(null));
    s.on("error", () => fim(null));
    s.on("connect", () => {
      s.write(comTamanho(Buffer.concat([varint(0), varint(777), mcString(MC_HOST), u16(MC_PORTA), varint(1)])));
      s.write(comTamanho(varint(0)));
    });
    s.on("data", (d) => {
      buf = Buffer.concat([buf, d]);
      try {
        const a = lerVarint(buf, 0); if (!a || buf.length < a[1] + a[0]) return;
        const [, p] = lerVarint(buf, a[1]);
        fim(JSON.parse(lerMcString(buf, p)[0]));
      } catch (e) { fim(null); }
    });
  });
}
const textoPlano = (c) => typeof c === "string" ? c : !c ? "" : (c.text || "") + (c.extra || []).map(textoPlano).join("");

// ======================= servidor =======================
const servidor = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(`Ponte Blocário funcionando.\nNo jogo: Multiplayer > Add Server > ws://${req.headers.host}\nConexões abertas: ${total}\n`);
});

servidor.on("upgrade", (req, sock) => {
  const ip = (req.headers["cf-connecting-ip"] || req.headers["x-forwarded-for"] || sock.remoteAddress || "?").toString().split(",")[0].trim();
  const recusar = (codigo, texto) => { sock.end(`HTTP/1.1 ${codigo} ${texto}\r\nConnection: close\r\n\r\n`); log(`recusado ${ip}: ${texto}`); };
  if ((req.headers.upgrade || "").toLowerCase() !== "websocket" || !req.headers["sec-websocket-key"]) return recusar(400, "Bad Request");
  const origem = req.headers.origin || "";
  if (ORIGENS.length && !ORIGENS.includes(origem)) return recusar(403, "Origem nao permitida");
  if ((porIp.get(ip) || 0) >= MAX_POR_IP) return recusar(429, "Muitas conexoes");

  const aceita = createHash("sha1").update(req.headers["sec-websocket-key"] + GUID).digest("base64");
  sock.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${aceita}\r\n\r\n`);
  sock.setNoDelay(true);
  porIp.set(ip, (porIp.get(ip) || 0) + 1);
  total++;
  new Conexao(sock, ip, origem);
});

// Uma conexão de jogador
class Conexao {
  constructor(sock, ip, origem) {
    this.sock = sock; this.ip = ip; this.id = Math.random().toString(36).slice(2, 7);
    this.estado = "inicio";      // inicio -> versao -> login_mc -> perfil -> jogo
    this.pend = Buffer.alloc(0); this.partes = [];
    this.mc = null; this.mcBuf = Buffer.alloc(0); this.guardados = [];
    this.fechado = false; this.nome = null; this.bytes = [0, 0];
    dbg(`+ ${this.id} de ${ip}${origem ? " (" + origem + ")" : ""}`);
    sock.on("data", (d) => this.dadosWs(d));
    sock.on("error", () => this.fechar("erro no navegador"));
    sock.on("close", () => this.fechar("navegador desconectou"));
  }

  enviar(dados, opcode = 2) { if (!this.sock.destroyed) this.sock.write(quadro(opcode, dados)); }

  erro(texto, codigo = 8) {
    // depois do SERVER_VERSION (v3+): FF, código, u16 tamanho, texto (JSON de chat)
    const msg = Buffer.from(JSON.stringify({ text: texto }), "utf8");
    this.enviar(this.estado === "inicio" ? Buffer.concat([Buffer.from([0xff, codigo, Math.min(msg.length, 255)]), msg.subarray(0, 255)])
                                         : Buffer.concat([Buffer.from([0xff, codigo]), u16(msg.length), msg]));
    this.fechar(texto);
  }

  fechar(motivo) {
    if (this.fechado) return;
    this.fechado = true;
    total--;
    const n = (porIp.get(this.ip) || 1) - 1;
    n ? porIp.set(this.ip, n) : porIp.delete(this.ip);
    try { this.sock.end(quadro(8, Buffer.from([0x03, 0xe8]))); } catch (e) {}
    try { this.mc && this.mc.destroy(); } catch (e) {}
    if (this.nome) log(`- ${this.nome} saiu (${motivo}) · ${(this.bytes[0] / 1024).toFixed(0)} KB enviados, ${(this.bytes[1] / 1024).toFixed(0)} KB recebidos`);
    else dbg(`- ${this.id} fechada (${motivo})`);
  }

  // ---------- entrada do navegador ----------
  dadosWs(d) {
    if (this.fechado) return;
    this.pend = this.pend.length ? Buffer.concat([this.pend, d]) : d;
    let qs;
    try { [qs, this.pend] = lerQuadros(this.pend); } catch (e) { return this.fechar(e.message); }
    for (const q of qs) {
      if (this.fechado) return;
      if (q.opcode === 8) return this.fechar("navegador saiu");
      if (q.opcode === 9) { this.enviar(q.dados, 10); continue; }
      if (q.opcode === 10) continue;
      this.partes.push(q.dados);
      if (q.opcode !== 0) this.tipo = q.opcode;
      if (!q.fin) continue;
      const msg = this.partes.length === 1 ? this.partes[0] : Buffer.concat(this.partes);
      this.partes = [];
      try { this.mensagem(msg, this.tipo === 1); } catch (e) { console.error(e); this.erro("Pacote inválido", 2); }
    }
  }

  mensagem(msg, texto) {
    if (this.estado === "jogo") {
      if (texto) return this.fechar("texto durante o jogo");
      if (msg[0] === 0xee) return;                 // mensagens extras do Eagler (skins etc.): ignoradas
      this.bytes[0] += msg.length;
      this.mc.write(comTamanho(msg));
      return;
    }
    if (this.estado === "inicio") {
      if (texto) return this.consulta(msg.toString("utf8"));
      return this.clienteVersao(msg);
    }
    if (texto) return this.fechar("texto inesperado");
    const tipo = msg[0];
    dbg(`  ${this.id} <- pacote 0x${tipo.toString(16)} (${msg.length}B) no estado ${this.estado}: ${msg.subarray(0, 64).toString("hex")}`);
    if (this.estado === "versao" && tipo === 0x04) return this.pedidoLogin(msg);
    if (this.estado === "perfil" && tipo === 0x07) return;               // skin/capa: ignorado por enquanto
    if (this.estado === "perfil" && tipo === 0x08) return this.terminarLogin();
    if (this.estado === "login_mc" && tipo === 0x07) { (this.perfisCedo ||= []).push(msg); return; }
    if (this.estado === "login_mc" && tipo === 0x08) { this.finishCedo = true; return; }
    this.erro("Pacote fora de ordem", 3);
  }

  // ---------- consulta da lista de servidores ----------
  async consulta(t) {
    t = t.trim().toLowerCase();
    if (!t.startsWith("accept:") || t.length > 128) return this.fechar("consulta inválida");
    const tipo = t.slice(7).trim();
    if (!tipo.startsWith("motd")) return this.fechar("consulta não suportada: " + tipo);
    const st = await statusDoServidor();
    const linhas = st ? textoPlano(st.description).split("\n").slice(0, 2) : ["§cServidor desligado"];
    const resposta = {
      name: NOME, brand: "blocario", vers: "Blocario/1.0", plaf: "paper", cracked: true,
      time: Date.now(), uuid: UUID_SERVIDOR, type: "motd",
      data: {
        cache: false, motd: linhas, icon: false,
        online: st?.players?.online || 0, max: st?.players?.max || 0,
        players: (st?.players?.sample || []).map((p) => p.name).slice(0, 9)
      }
    };
    this.enviar(Buffer.from(JSON.stringify(resposta), "utf8"), 1);
    this.fechar("consulta respondida");
  }

  // ---------- 0x01 CLIENT_VERSION ----------
  clienteVersao(msg) {
    const r = new Leitor(msg);
    if (r.u8() !== 0x01 || r.u8() !== 0x02) return this.fechar("cliente Eagler antigo (não suportado)");
    const eag = []; for (let i = r.u16(); i > 0; i--) eag.push(r.u16());
    const mcs = []; for (let i = r.u16(); i > 0; i--) mcs.push(r.u16());
    this.marca = r.u8str(); this.versaoCliente = r.u8str();
    dbg(`  ${this.id} cliente "${this.marca}" ${this.versaoCliente} · eagler ${eag} · mc ${mcs}`);
    if (!eag.includes(5)) return this.versaoErrada("Atualize o jogo (precisa do protocolo Eagler 5)");
    this.proto = Math.max(...mcs);
    if (this.proto < 764) return this.versaoErrada("Este servidor é 26.3; use o Eaglercraft 26.x");
    this.estado = "versao";
    // SERVER_VERSION v5: 02, u16 5, u16 mc, marca, versão, auth=0, sal(u16 0), escolha de apelido=1 (o cliente usa o próprio nome)
    this.enviar(Buffer.concat([Buffer.from([0x02]), u16(5), u16(this.proto), u8str("Blocario"), u8str("1.0"), Buffer.from([0]), u16(0), Buffer.from([1])]));
  }

  versaoErrada(motivo) {
    const m = Buffer.from(motivo, "latin1");
    this.enviar(Buffer.concat([Buffer.from([0x03]), u16(1), u16(5), u16(2), u16(764), u16(777), Buffer.from([m.length]), m]));
    this.fechar(motivo);
  }

  // ---------- 0x04 CLIENT_REQUEST_LOGIN ----------
  pedidoLogin(msg) {
    const r = new Leitor(msg); r.u8();
    const nome = r.u8str();
    r.u8str();                       // servidor pedido (ignorado)
    r.bytes(r.u8());                 // senha (não usada)
    if (!/^[A-Za-z0-9_]{3,16}$/.test(nome)) return this.erro("Nome inválido: use de 3 a 16 letras, números ou _");
    this.nome = nome;
    this.estado = "login_mc";
    log(`+ ${nome} entrando (${this.marca} ${this.versaoCliente}) de ${this.ip}`);

    this.mc = net.connect({ host: MC_HOST, port: MC_PORTA });
    this.mc.setNoDelay(true);
    this.mc.on("connect", () => {
      // Handshake (próximo estado = 2, login) e Login Start, como um cliente normal faria
      this.mc.write(comTamanho(Buffer.concat([varint(0), varint(this.proto), mcString(MC_HOST), u16(MC_PORTA), varint(2)])));
      this.mc.write(comTamanho(Buffer.concat([varint(0), mcString(nome), uuidOffline(nome)])));
    });
    this.mc.on("data", (d) => this.dadosMc(d));
    this.mc.on("error", (e) => {
      if (e.code === "ECONNREFUSED") { log("! o servidor Minecraft não está ligado"); return this.erro("O servidor está desligado agora. Tente mais tarde."); }
      this.fechar("servidor: " + e.code);
    });
    this.mc.on("close", () => this.fechar("servidor fechou"));
  }

  // ---------- pacotes vindos do servidor Minecraft ----------
  dadosMc(d) {
    this.mcBuf = this.mcBuf.length ? Buffer.concat([this.mcBuf, d]) : d;
    let p = 0;
    for (;;) {
      const r = lerVarint(this.mcBuf, p);
      if (!r || this.mcBuf.length < r[1] + r[0]) break;
      const pacote = this.mcBuf.subarray(r[1], r[1] + r[0]);
      p = r[1] + r[0];
      this.pacoteMc(Buffer.from(pacote));
      if (this.fechado) return;
    }
    this.mcBuf = this.mcBuf.subarray(p);
  }

  pacoteMc(pacote) {
    if (this.estado === "jogo") { this.bytes[1] += pacote.length; return this.enviar(pacote); }
    if (this.estado === "perfil") { this.guardados.push(pacote); return; }
    // estado de login no servidor
    const [id, p] = lerVarint(pacote, 0);
    dbg(`  ${this.id} servidor -> login 0x${id.toString(16)} (${pacote.length}B)`);
    if (id === 0x00) {                               // Disconnect
      let t = "Desconectado"; try { t = textoPlano(JSON.parse(lerMcString(pacote, p)[0])); } catch (e) {}
      return this.erro(t);
    }
    if (id === 0x01) return this.erro("O servidor está em modo online. Use online-mode=false.");
    if (id === 0x03) return this.erro("Desligue a compressão: network-compression-threshold=-1");
    if (id === 0x04) {                               // Login Plugin Request -> "não entendo"
      const [msgId] = lerVarint(pacote, p);
      this.mc.write(comTamanho(Buffer.concat([varint(0x02), varint(msgId), Buffer.from([0])])));
      return;
    }
    if (id === 0x05) {                               // Cookie Request -> sem cookie
      const [chave] = lerMcString(pacote, p);
      this.mc.write(comTamanho(Buffer.concat([varint(0x04), mcString(chave), Buffer.from([0])])));
      return;
    }
    if (id === 0x02) {                               // Login Success
      const uuid = pacote.subarray(p, p + 16);
      const [nome] = lerMcString(pacote, p + 16);
      this.estado = "perfil";
      // SERVER_ALLOW_LOGIN v5: 05, nome, uuid(16), capacidades aceitas = nenhuma
      this.enviar(Buffer.concat([Buffer.from([0x05]), u8str(nome), uuid, varint(0), Buffer.from([0])]));
      if (this.finishCedo) this.terminarLogin();
      return;
    }
    dbg(`  ${this.id} pacote de login desconhecido 0x${id.toString(16)}`);
  }

  // ---------- 0x08 CLIENT_FINISH_LOGIN ----------
  terminarLogin() {
    this.enviar(Buffer.from([0x09]));                       // SERVER_FINISH_LOGIN
    this.mc.write(comTamanho(varint(0x03)));                // Login Acknowledged (o cliente não manda)
    this.estado = "jogo";
    for (const p of this.guardados) { this.bytes[1] += p.length; this.enviar(p); }
    this.guardados = [];
    log(`  ${this.nome} entrou no jogo`);
  }
}

servidor.listen(PORTA, HOST, () => {
  log(`Ponte ligada em ws://${HOST === "0.0.0.0" ? "localhost" : HOST}:${PORTA}  →  Minecraft em ${MC_HOST}:${MC_PORTA}`);
  if (!ORIGENS.length) log("  (qualquer site pode usar a ponte; defina ORIGENS para limitar)");
});
