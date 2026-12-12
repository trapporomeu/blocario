// /api/google
//   GET ?volta=/play/            -> manda a pessoa para o Google
//   GET ?code=...&state=...      -> o Google devolve aqui; cria/entra na conta e volta ao site
import { randomBytes } from "node:crypto";
import { q, um } from "./_lib/db.js";
import { criarSessao, adicionarCookie, lerCookies, usuarioAtual } from "./_lib/http.js";
import { googleConfigurado, urlDoGoogle, trocarCodigo } from "./_lib/google.js";

const COOKIE_ESTADO = "blocario_google";

function redirecionar(res, url) {
  res.statusCode = 302;
  res.setHeader("Location", url);
  res.setHeader("Cache-Control", "no-store");
  res.end();
}
const voltaSegura = (v) => (typeof v === "string" && /^\/(?!\/)/.test(v) ? v : "/play/");
const comAviso = (url, aviso) => url + (url.includes("?") ? "&" : "?") + "login=" + aviso;

// Gera um nome de jogador válido e livre a partir do nome do Google.
async function nomeLivre(base) {
  let nome = String(base).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9_]/g, "").slice(0, 12);
  if (nome.length < 3) nome = "Jogador";
  for (let i = 0; i < 20; i++) {
    const tentativa = i === 0 ? nome : nome + Math.floor(100 + Math.random() * 9900);
    if (!(await um("select 1 from usuarios where lower(nome) = lower($1)", [tentativa]))) return tentativa;
  }
  return "Jogador" + randomBytes(3).toString("hex");
}

export default async function handler(req, res) {
  const query = req.query || Object.fromEntries(new URL(req.url, "http://x").searchParams);

  // 1) início: vai para o Google
  if (!query.code && !query.error) {
    const volta = voltaSegura(query.volta);
    if (!googleConfigurado()) return redirecionar(res, comAviso(volta, "google-desligado"));
    const estado = randomBytes(16).toString("base64url");
    adicionarCookie(req, res, COOKIE_ESTADO, estado + "|" + volta, 600);
    return redirecionar(res, urlDoGoogle(req, estado));
  }

  // 2) volta do Google
  const [estado, voltaCookie] = String(lerCookies(req)[COOKIE_ESTADO] || "").split("|");
  const volta = voltaSegura(voltaCookie);
  adicionarCookie(req, res, COOKIE_ESTADO, "", 0);
  if (query.error) return redirecionar(res, comAviso(volta, "google-cancelado"));
  if (!estado || estado !== query.state) return redirecionar(res, comAviso(volta, "google-erro"));

  try {
    const g = await trocarCodigo(req, String(query.code));
    let u = await um("select id from usuarios where google_id = $1", [g.googleId]);
    if (!u) {
      const logado = await usuarioAtual(req);
      // já tem conta com o mesmo e-mail (ou está logado)? liga o Google nela
      const mesma = logado || (g.email && (await um("select id from usuarios where lower(email) = $1", [g.email])));
      if (mesma) {
        await q("update usuarios set google_id = $1, email = coalesce(email, $2) where id = $3", [g.googleId, g.email, mesma.id]);
        u = { id: mesma.id };
      } else {
        u = await um("insert into usuarios (nome, email, google_id) values ($1, $2, $3) returning id", [await nomeLivre(g.nome), g.email, g.googleId]);
      }
    }
    await criarSessao(req, res, u.id);
    return redirecionar(res, comAviso(volta, "ok"));
  } catch (e) {
    console.error(e);
    return redirecionar(res, comAviso(volta, "google-erro"));
  }
}
