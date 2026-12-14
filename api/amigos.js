// /api/amigos   (precisa estar logado)
//   GET                                -> { amigos, pedidos, enviados, naoLidas }
//   POST { acao: "pedir",   nome }     -> manda pedido (se a outra pessoa já pediu, vira amizade)
//   POST { acao: "aceitar", id }
//   POST { acao: "remover", id }       -> recusa pedido, cancela pedido ou desfaz amizade
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, exigirUsuario } from "./_lib/http.js";

const ONLINE_SEGUNDOS = 120;

export default rota(async (req, res, corpo) => {
  metodo(req, "GET", "POST");
  const eu = await exigirUsuario(req);
  await q("update usuarios set visto_em = now() where id = $1", [eu.id]);

  if (req.method === "GET") {
    const linhas = await q(
      `select u.id, u.nome, a.aceita, a.de_id = $1 as enviei,
              u.visto_em > now() - make_interval(secs => $2) as online,
              (select count(*)::int from mensagens m where m.de_id = u.id and m.para_id = $1 and not m.lida) as nao_lidas,
              (select p.jogo_id from partidas p where p.usuario_id = u.id and p.visto_em > now() - interval '2 minutes'
                order by p.inicio desc limit 1) as jogando
         from amizades a
         join usuarios u on u.id = case when a.de_id = $1 then a.para_id else a.de_id end
        where a.de_id = $1 or a.para_id = $1
        order by online desc, lower(u.nome)`,
      [eu.id, ONLINE_SEGUNDOS]
    );
    // "jogando" (the game they're in) only goes to accepted friends
    const pessoa = (l) => ({ id: l.id, nome: l.nome, online: !!l.online, naoLidas: l.nao_lidas || 0, ...(l.aceita && l.jogando ? { jogando: l.jogando } : {}) });
    const amigos = linhas.filter((l) => l.aceita).map(pessoa);
    return {
      amigos,
      pedidos: linhas.filter((l) => !l.aceita && !l.enviei).map(pessoa),
      enviados: linhas.filter((l) => !l.aceita && l.enviei).map(pessoa),
      naoLidas: amigos.reduce((t, a) => t + a.naoLidas, 0)
    };
  }

  const id = Number(corpo.id);

  if (corpo.acao === "pedir") {
    const outro = await um("select id, nome from usuarios where lower(nome) = lower($1)", [String(corpo.nome || "").trim()]);
    if (!outro) throw new ErroHttp(404, "No player has that name.");
    if (outro.id === eu.id) throw new ErroHttp(400, "You can't add yourself.");
    const contrario = await um("select aceita from amizades where de_id = $1 and para_id = $2", [outro.id, eu.id]);
    if (contrario) {
      await q("update amizades set aceita = true where de_id = $1 and para_id = $2", [outro.id, eu.id]);
      return { ok: true, mensagem: `You and ${outro.nome} are now friends!` };
    }
    await q("insert into amizades (de_id, para_id) values ($1, $2) on conflict do nothing", [eu.id, outro.id]);
    return { ok: true, mensagem: `Friend request sent to ${outro.nome}.` };
  }

  if (corpo.acao === "aceitar") {
    await q("update amizades set aceita = true where de_id = $1 and para_id = $2", [id, eu.id]);
    return { ok: true };
  }

  if (corpo.acao === "remover") {
    await q("delete from amizades where (de_id = $1 and para_id = $2) or (de_id = $2 and para_id = $1)", [eu.id, id]);
    return { ok: true };
  }

  throw new ErroHttp(400, "Unknown action.");
});
