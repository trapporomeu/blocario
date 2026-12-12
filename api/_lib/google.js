// Login com Google (OAuth 2.0 / OpenID Connect, fluxo "authorization code").
// Precisa das variáveis GOOGLE_CLIENT_ID e GOOGLE_CLIENT_SECRET (veja LOGIN-GOOGLE.md).

export const googleConfigurado = () => !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

// Endereço para onde o Google devolve a pessoa. Tem que ser IGUAL ao cadastrado
// no Google Cloud Console (em "URIs de redirecionamento autorizados").
export function enderecoDeVolta(req) {
  if (process.env.GOOGLE_REDIRECT_URI) return process.env.GOOGLE_REDIRECT_URI;
  const proto = String(req.headers["x-forwarded-proto"] || (process.env.VERCEL ? "https" : "http")).split(",")[0];
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  return `${proto}://${host}/api/google`;
}

export function urlDoGoogle(req, estado) {
  const p = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: enderecoDeVolta(req),
    response_type: "code",
    scope: "openid email profile",
    state: estado,
    prompt: "select_account"
  });
  return "https://accounts.google.com/o/oauth2/v2/auth?" + p;
}

// Troca o "code" pelo id_token e devolve os dados da pessoa.
export async function trocarCodigo(req, code) {
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID,
      client_secret: process.env.GOOGLE_CLIENT_SECRET,
      redirect_uri: enderecoDeVolta(req),
      grant_type: "authorization_code"
    })
  });
  const dados = await r.json().catch(() => ({}));
  if (!r.ok || !dados.id_token) throw new Error("O Google recusou o login: " + (dados.error_description || dados.error || r.status));

  // O id_token veio direto do Google por HTTPS (não passou pelo navegador),
  // então dá para ler o conteúdo sem conferir a assinatura. Mesmo assim
  // conferimos para quem ele foi emitido e se não venceu.
  const info = JSON.parse(Buffer.from(dados.id_token.split(".")[1], "base64url").toString("utf8"));
  if (info.aud !== process.env.GOOGLE_CLIENT_ID) throw new Error("Token do Google para outro aplicativo.");
  if (!["accounts.google.com", "https://accounts.google.com"].includes(info.iss)) throw new Error("Token com emissor inválido.");
  if (info.exp * 1000 < Date.now()) throw new Error("Token do Google vencido.");
  return {
    googleId: String(info.sub),
    email: info.email_verified ? String(info.email || "").toLowerCase() : null,
    nome: info.given_name || info.name || (info.email || "").split("@")[0] || "Jogador"
  };
}
