// /api/stats
//   GET  -> { jogos: { "26.3": { partidas, jogadores, agora } }, minhas: { "26.3": 4 },
//            total: { partidas, contas, agora } }
//   POST { acao: "inicio", jogo }          -> { id }
//   POST { acao: "vivo", id }              a página do jogo avisa a cada minuto (para o "jogando agora")
//   POST { acao: "fim", id, segundos }
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, usuarioAtual, idValido } from "./_lib/http.js";
import { garantirTabelas } from "./_lib/migracoes.js";

// "jogando agora" = partidas que deram sinal de vida nos últimos 2 minutos
const VIVO = "visto_em > now() - interval '2 minutes'";

export default rota(async (req, res, corpo) => {
  metodo(req, "GET", "POST");
  await garantirTabelas();
  const usuario = await usuarioAtual(req);

  if (req.method === "GET") {
    const linhas = await q(
      `select jogo_id, count(*)::int as partidas, count(distinct usuario_id)::int as jogadores,
              count(*) filter (where ${VIVO})::int as agora
         from partidas where inicio > now() - interval '30 days' group by jogo_id`
    );
    const jogos = Object.fromEntries(linhas.map((l) => [l.jogo_id, { partidas: l.partidas, jogadores: l.jogadores, agora: l.agora }]));
    let minhas = {};
    if (usuario) {
      const m = await q("select jogo_id, count(*)::int as n from partidas where usuario_id = $1 group by jogo_id", [usuario.id]);
      minhas = Object.fromEntries(m.map((l) => [l.jogo_id, l.n]));
    }
    // totais para a página inicial
    const t = await um(
      `select (select count(*)::int from partidas where inicio > now() - interval '30 days') as partidas,
              (select count(*)::int from usuarios) as contas,
              (select count(*)::int from partidas where ${VIVO}) as agora`
    );
    return { jogos, minhas, total: { partidas: t.partidas, contas: t.contas, agora: t.agora } };
  }

  if (corpo.acao === "inicio") {
    const p = await um("insert into partidas (jogo_id, usuario_id, visto_em) values ($1, $2, now()) returning id", [idValido(corpo.jogo), usuario?.id ?? null]);
    return { id: Number(p.id) };
  }
  if (corpo.acao === "vivo") {
    await q("update partidas set visto_em = now() where id = $1 and inicio > now() - interval '1 day'", [Number(corpo.id) || 0]);
    return { ok: true };
  }
  if (corpo.acao === "fim") {
    const seg = Math.max(0, Math.min(24 * 3600, Number(corpo.segundos) | 0));
    // só atualiza partidas recentes, para ninguém mexer em partida antiga
    await q("update partidas set segundos = greatest(segundos, $2), visto_em = null where id = $1 and inicio > now() - interval '1 day'", [Number(corpo.id) || 0, seg]);
    return { ok: true };
  }
  throw new ErroHttp(400, "Ação desconhecida.");
});
