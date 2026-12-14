// /api/servidores   (lista de servidores, como a do eaglercraft.com)
//   GET                                               -> { servidores: [...], versoes: [...] }
//   POST { acao: "criar",  nome, endereco, versao, descricao }   (precisa estar logado)
//   POST { acao: "votar",  id }      um voto por servidor por dia, por conta
//   POST { acao: "apagar", id }      só quem cadastrou
// O "online agora" de cada servidor é perguntado pelo próprio navegador (página Servidores).
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, usuarioAtual, exigirUsuario } from "./_lib/http.js";
import { garantirTabelas } from "./_lib/migracoes.js";

export const VERSOES = ["26.4", "26.3", "1.12", "1.8", "1.5.2", "Outra"];
const MAX_POR_CONTA = 3;
const ENDERECO = /^wss?:\/\/[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*(:\d{1,5})?(\/[\w\-./~%]*)?$/i;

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
    const linhas = await q(
      `select s.id, s.nome, s.endereco, s.versao, s.descricao, s.criado_em, u.nome as dono, s.dono_id,
              (select count(*)::int from votos_servidor v where v.servidor_id = s.id
                  and v.dia >= date_trunc('month', current_date)) as votos_mes,
              (select count(*)::int from votos_servidor v where v.servidor_id = s.id) as votos_total,
              exists (select 1 from votos_servidor v where v.servidor_id = s.id
                  and v.usuario_id = $1 and v.dia = current_date) as votei_hoje
         from servidores s join usuarios u on u.id = s.dono_id
        order by votos_mes desc, votos_total desc, s.criado_em asc
        limit 200`,
      [eu?.id ?? 0]
    );
    return {
      versoes: VERSOES,
      servidores: linhas.map((l) => ({
        id: l.id, nome: l.nome, endereco: l.endereco, versao: l.versao, descricao: l.descricao,
        dono: l.dono, meu: !!eu && l.dono_id === eu.id, criado: l.criado_em,
        votosMes: l.votos_mes, votosTotal: l.votos_total, voteiHoje: !!l.votei_hoje
      }))
    };
  }

  const eu = await exigirUsuario(req);
  const id = Number(corpo.id) || 0;

  if (corpo.acao === "criar") {
    const nome = texto(corpo.nome, 3, 40, "Name");
    const endereco = texto(corpo.endereco, 6, 120, "Address").replace(/\s/g, "");
    if (!ENDERECO.test(endereco)) throw new ErroHttp(400, "The address has to start with wss:// (or ws://), like wss://myserver.com");
    const versao = VERSOES.includes(corpo.versao) ? corpo.versao : "Outra";
    const descricao = texto(corpo.descricao, 0, 200, "Description");
    const n = await um("select count(*)::int as n from servidores where dono_id = $1", [eu.id]);
    if (n.n >= MAX_POR_CONTA) throw new ErroHttp(400, `Each account can add up to ${MAX_POR_CONTA} servers.`);
    const igual = await um("select 1 from servidores where lower(endereco) = lower($1)", [endereco]);
    if (igual) throw new ErroHttp(409, "That address is already on the list.");
    const s = await um(
      "insert into servidores (nome, endereco, versao, descricao, dono_id) values ($1, $2, $3, $4, $5) returning id",
      [nome, endereco, versao, descricao, eu.id]
    );
    return { id: s.id };
  }

  if (corpo.acao === "votar") {
    const s = await um("select id from servidores where id = $1", [id]);
    if (!s) throw new ErroHttp(404, "Server not found.");
    const r = await q(
      "insert into votos_servidor (servidor_id, usuario_id) values ($1, $2) on conflict do nothing returning servidor_id",
      [id, eu.id]
    );
    if (!r.length) throw new ErroHttp(409, "You already voted for this server today. Come back tomorrow!");
    return { ok: true };
  }

  if (corpo.acao === "apagar") {
    const r = await q("delete from servidores where id = $1 and dono_id = $2 returning id", [id, eu.id]);
    if (!r.length) throw new ErroHttp(404, "Server not found (or it isn't yours).");
    return { ok: true };
  }

  throw new ErroHttp(400, "Unknown action.");
});
