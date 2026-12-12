// Utilidades comuns das rotas da API.
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { q, um } from "./db.js";

const scrypt = promisify(scryptCb);
const COOKIE = "blocario_sessao";
const DIAS_SESSAO = 30;

export class ErroHttp extends Error {
  constructor(status, mensagem) { super(mensagem); this.status = status; }
}

// Envolve uma rota: trata erros e responde em JSON.
export function rota(fn) {
  return async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const corpo = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const resultado = await fn(req, res, corpo);
      if (!res.writableEnded) res.status(200).json(resultado ?? { ok: true });
    } catch (e) {
      const status = e.status || 500;
      if (status === 500) console.error(e);
      res.status(status).json({ erro: status === 500 ? "Erro no servidor." : e.message });
    }
  };
}

export function metodo(req, ...permitidos) {
  if (!permitidos.includes(req.method)) throw new ErroHttp(405, "Método não permitido.");
}

// ---------- senhas ----------
export async function gerarHash(senha) {
  const sal = randomBytes(16);
  const chave = await scrypt(senha, sal, 64);
  return `scrypt$${sal.toString("base64")}$${chave.toString("base64")}`;
}
export async function conferirSenha(senha, guardado) {
  const [tipo, sal64, chave64] = String(guardado).split("$");
  if (tipo !== "scrypt") return false;
  const esperado = Buffer.from(chave64, "base64");
  const chave = await scrypt(senha, Buffer.from(sal64, "base64"), esperado.length);
  return timingSafeEqual(chave, esperado);
}

// ---------- sessões ----------
const hashToken = (t) => createHash("sha256").update(t).digest("hex");

function lerCookies(req) {
  const out = {};
  for (const parte of String(req.headers.cookie || "").split(";")) {
    const i = parte.indexOf("=");
    if (i > 0) out[parte.slice(0, i).trim()] = decodeURIComponent(parte.slice(i + 1).trim());
  }
  return out;
}

// Acrescenta um cookie (sem apagar os outros que a resposta já tem).
export function adicionarCookie(req, res, nome, valor, maxAge) {
  const seguro = (req.headers["x-forwarded-proto"] || "").includes("https") || process.env.VERCEL ? "; Secure" : "";
  const novo = `${nome}=${encodeURIComponent(valor)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${seguro}`;
  const atual = res.getHeader("Set-Cookie");
  res.setHeader("Set-Cookie", atual ? [].concat(atual, novo) : novo);
}
export { lerCookies };

function definirCookie(req, res, valor, maxAge) {
  adicionarCookie(req, res, COOKIE, valor, maxAge);
}

export async function criarSessao(req, res, usuarioId) {
  const token = randomBytes(32).toString("base64url");
  await q(
    "insert into sessoes (token_hash, usuario_id, expira_em) values ($1, $2, now() + make_interval(days => $3))",
    [hashToken(token), usuarioId, DIAS_SESSAO]
  );
  definirCookie(req, res, token, DIAS_SESSAO * 86400);
}

export async function encerrarSessao(req, res) {
  const token = lerCookies(req)[COOKIE];
  if (token) await q("delete from sessoes where token_hash = $1", [hashToken(token)]);
  definirCookie(req, res, "", 0);
}

// Devolve { id, nome } do usuário logado, ou null.
export async function usuarioAtual(req) {
  const token = lerCookies(req)[COOKIE];
  if (!token) return null;
  const u = await um(
    `select u.id, u.nome from sessoes s join usuarios u on u.id = s.usuario_id
      where s.token_hash = $1 and s.expira_em > now()`,
    [hashToken(token)]
  );
  return u ? { id: u.id, nome: u.nome } : null;
}

export async function exigirUsuario(req) {
  const u = await usuarioAtual(req);
  if (!u) throw new ErroHttp(401, "Entre na sua conta primeiro.");
  return u;
}

// Jogo/sala: só letras, números, ponto, hífen e sublinhado.
export function idValido(v, nome = "jogo") {
  const s = String(v || "");
  if (!/^[a-z0-9._-]{1,40}$/i.test(s)) throw new ErroHttp(400, `Campo "${nome}" inválido.`);
  return s;
}
