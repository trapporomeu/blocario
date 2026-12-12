// /api/conta
//   GET                                         -> { usuario: {id, nome, email, google} | null, google: bool }
//   POST { acao: "criar",  nome, email, senha }
//   POST { acao: "entrar", login, senha }        (login = e-mail ou nome)
//   POST { acao: "sair" }
//   POST { acao: "nome", nome }                  (trocar o nome de jogador)
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, gerarHash, conferirSenha, criarSessao, encerrarSessao, usuarioAtual, exigirUsuario } from "./_lib/http.js";
import { googleConfigurado } from "./_lib/google.js";

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export function validarNome(nome) {
  nome = String(nome || "").trim();
  if (!/^[A-Za-z0-9_]{3,16}$/.test(nome)) throw new ErroHttp(400, "O nome precisa ter de 3 a 16 letras, números ou _ (sem espaço).");
  return nome;
}
function validarEmail(email) {
  email = String(email || "").trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ErroHttp(400, "Digite um e-mail válido.");
  return email;
}
function validarSenha(senha) {
  senha = String(senha || "");
  if (senha.length < 6 || senha.length > 200) throw new ErroHttp(400, "A senha precisa ter pelo menos 6 caracteres.");
  return senha;
}

async function perfil(id) {
  const u = await um("select id, nome, email, google_id is not null as google from usuarios where id = $1", [id]);
  return u && { id: u.id, nome: u.nome, email: u.email, google: !!u.google };
}

export default rota(async (req, res, corpo) => {
  metodo(req, "GET", "POST");

  if (req.method === "GET") {
    const atual = await usuarioAtual(req);
    if (atual) await q("update usuarios set visto_em = now() where id = $1", [atual.id]);
    return { usuario: atual ? await perfil(atual.id) : null, google: googleConfigurado() };
  }

  if (corpo.acao === "sair") {
    await encerrarSessao(req, res);
    return { usuario: null };
  }

  if (corpo.acao === "criar") {
    const nome = validarNome(corpo.nome);
    const email = validarEmail(corpo.email);
    const senha = validarSenha(corpo.senha);
    if (await um("select 1 from usuarios where lower(email) = $1", [email])) throw new ErroHttp(409, "Já existe uma conta com esse e-mail. Use \"Entrar\".");
    if (await um("select 1 from usuarios where lower(nome) = lower($1)", [nome])) throw new ErroHttp(409, "Esse nome de jogador já está em uso.");
    const u = await um("insert into usuarios (nome, email, senha_hash) values ($1, $2, $3) returning id", [nome, email, await gerarHash(senha)]);
    await criarSessao(req, res, u.id);
    return { usuario: await perfil(u.id) };
  }

  if (corpo.acao === "entrar") {
    const login = String(corpo.login ?? corpo.email ?? corpo.nome ?? "").trim();
    const senha = validarSenha(corpo.senha);
    const u = login.includes("@")
      ? await um("select id, senha_hash, google_id from usuarios where lower(email) = lower($1)", [login])
      : await um("select id, senha_hash, google_id from usuarios where lower(nome) = lower($1)", [login]);
    if (u && !u.senha_hash && u.google_id) throw new ErroHttp(400, "Essa conta foi criada com o Google. Use \"Continuar com Google\".");
    if (!u || !(await conferirSenha(senha, u.senha_hash))) {
      await esperar(600);                       // atrasa quem tenta adivinhar senha
      throw new ErroHttp(401, "E-mail ou senha incorretos.");
    }
    await criarSessao(req, res, u.id);
    return { usuario: await perfil(u.id) };
  }

  if (corpo.acao === "nome") {
    const eu = await exigirUsuario(req);
    const nome = validarNome(corpo.nome);
    if (await um("select 1 from usuarios where lower(nome) = lower($1) and id <> $2", [nome, eu.id])) throw new ErroHttp(409, "Esse nome de jogador já está em uso.");
    await q("update usuarios set nome = $1 where id = $2", [nome, eu.id]);
    return { usuario: await perfil(eu.id) };
  }

  throw new ErroHttp(400, "Ação desconhecida.");
});
