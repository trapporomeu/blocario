// /api/mundos   (mundos compartilhados: o "Shared World" do Eaglercraft)
//   GET                                                      -> { mundos: [...], versoes, modos }
//   POST { acao: "criar",   nome, versao, modo, codigo, servidor, descricao }   (precisa estar logado)
//   POST { acao: "renovar", id }   "ainda está aberto": mais HORAS horas na lista
//   POST { acao: "apagar",  id }   só quem divulgou
// Um mundo compartilhado só existe enquanto o dono está jogando, então cada anúncio
// some sozinho depois de HORAS horas (o dono pode renovar).
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, usuarioAtual, exigirUsuario } from "./_lib/http.js";
import { garantirTabelas } from "./_lib/migracoes.js";

const VERSOES = ["26.4", "26.3", "1.12", "1.8", "1.5.2", "Outra"];
const MODOS = ["Sobrevivência", "Criativo", "Aventura", "Hardcore"];
const HORAS = 6;
const MAX_POR_CONTA = 2;
const CODIGO = /^[a-z0-9]{3,16}$/i;
const RELAY = /^wss?:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:\d{1,5})?(\/[\w\-./~%]*)?$/i;

const texto = (v, min, max, nome) => {
  const t = String(v ?? "").replace(/\s+/g, " ").trim();
  if (t.length < min) throw new ErroHttp(400, `${nome} is too short.`);
  if (t.length > max) throw new ErroHttp(400, `${nome} can have up to ${max} characters.`);
  return t;
};

export default rota(async (req, res, corpo) => {
  metodo(req, "GET", "POST");
  await garantirTabelas();

  if (req.method === "GET") {
    const eu = await usuarioAtual(req);
    await q("delete from mundos where expira_em < now() - interval '1 day'");   // faxina
    const linhas = await q(
      `select m.*, u.nome as dono from mundos m join usuarios u on u.id = m.dono_id
        where m.expira_em > now() order by m.criado_em desc limit 200`
    );
    return {
      versoes: VERSOES, modos: MODOS, horas: HORAS,
      mundos: linhas.map((l) => ({
        id: l.id, nome: l.nome, versao: l.versao, modo: l.modo, codigo: l.codigo,
        servidor: l.servidor, descricao: l.descricao, dono: l.dono,
        meu: !!eu && l.dono_id === eu.id, criado: l.criado_em, expira: l.expira_em
      }))
    };
  }

  const eu = await exigirUsuario(req);
  const id = Number(corpo.id) || 0;

  if (corpo.acao === "criar") {
    const nome = texto(corpo.nome, 3, 40, "Name");
    const codigo = texto(corpo.codigo, 3, 16, "Code").replace(/\s/g, "");
    if (!CODIGO.test(codigo)) throw new ErroHttp(400, "The world code is only letters and numbers (the game shows it, for example abcde).");
    const servidor = texto(corpo.servidor, 0, 120, "Relay").replace(/\s/g, "");
    if (servidor && !RELAY.test(servidor)) throw new ErroHttp(400, "The relay has to start with wss://, like wss://relay.deev.is/");
    const versao = VERSOES.includes(corpo.versao) ? corpo.versao : "Outra";
    const modo = MODOS.includes(corpo.modo) ? corpo.modo : MODOS[0];
    const descricao = texto(corpo.descricao, 0, 200, "Description");
    const n = await um("select count(*)::int as n from mundos where dono_id = $1 and expira_em > now()", [eu.id]);
    if (n.n >= MAX_POR_CONTA) throw new ErroHttp(400, `Each account can share up to ${MAX_POR_CONTA} worlds at a time.`);
    const m = await um(
      `insert into mundos (nome, versao, modo, codigo, servidor, descricao, dono_id, expira_em)
       values ($1, $2, $3, $4, $5, $6, $7, now() + make_interval(hours => $8)) returning id`,
      [nome, versao, modo, codigo, servidor, descricao, eu.id, HORAS]
    );
    return { id: m.id };
  }

  if (corpo.acao === "renovar") {
    const r = await q(
      "update mundos set expira_em = now() + make_interval(hours => $3) where id = $1 and dono_id = $2 returning id",
      [id, eu.id, HORAS]
    );
    if (!r.length) throw new ErroHttp(404, "World not found (or it isn't yours).");
    return { ok: true };
  }

  if (corpo.acao === "apagar") {
    const r = await q("delete from mundos where id = $1 and dono_id = $2 returning id", [id, eu.id]);
    if (!r.length) throw new ErroHttp(404, "World not found (or it isn't yours).");
    return { ok: true };
  }

  throw new ErroHttp(400, "Unknown action.");
});
