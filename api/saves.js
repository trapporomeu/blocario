// /api/saves  (backup dos mundos na nuvem; precisa estar logado)
//   GET                               -> { saves: [{id, jogo, tamanho, partes, meta, criado_em}] }  every backup that has meta
//                                        (CoalLauncher's Worlds page: one world per backup, jogo = "fw-<hash of the world>")
//   GET ?jogo=26.3                    -> { saves: [{id, tamanho, partes, mundos, criado_em}] }
//   GET ?jogo=26.3&id=7&parte=0       -> { dados: "<base64>" }
//   POST { acao: "iniciar", jogo, tamanho, partes, mundos, meta? } -> { id }
//   POST { acao: "parte", id, n, dados }
//   POST { acao: "concluir", id }
//   POST { acao: "apagar", id }
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, exigirUsuario, idValido } from "./_lib/http.js";
import { garantirTabelas } from "./_lib/migracoes.js";

const MAX_TOTAL = 60 * 1024 * 1024;   // 60 MB por backup (compactado)
const MAX_PARTE = 3 * 1024 * 1024;    // 3 MB por parte (cabe no limite da Vercel em base64)
const GUARDAR = 3;                    // quantos backups manter por jogo (ou por mundo)
const MAX_COM_META = 60;              // backups de mundos (CoalLauncher) por conta, no total

async function saveDoUsuario(id, usuario) {
  const s = await um("select * from saves where id = $1 and usuario_id = $2", [Number(id) || 0, usuario.id]);
  if (!s) throw new ErroHttp(404, "Backup not found.");
  return s;
}

export default rota(async (req, res, corpo) => {
  metodo(req, "GET", "POST");
  const usuario = await exigirUsuario(req);
  await garantirTabelas();

  if (req.method === "GET") {
    if (req.query.jogo == null && req.query.id == null) {
      const saves = await q(
        `select id, jogo_id as jogo, tamanho, partes, meta, criado_em from saves
          where usuario_id = $1 and completo and meta is not null order by criado_em desc limit $2`,
        [usuario.id, MAX_COM_META]
      );
      return { saves };
    }
    const jogo = idValido(req.query.jogo);
    if (req.query.id != null) {
      const s = await saveDoUsuario(req.query.id, usuario);
      const p = await um("select dados from save_partes where save_id = $1 and n = $2", [s.id, Number(req.query.parte) || 0]);
      if (!p) throw new ErroHttp(404, "Part not found.");
      return { dados: p.dados };
    }
    const saves = await q(
      `select id, tamanho, partes, mundos, criado_em from saves
        where usuario_id = $1 and jogo_id = $2 and completo order by criado_em desc limit $3`,
      [usuario.id, jogo, GUARDAR]
    );
    return { saves };
  }

  switch (corpo.acao) {
    case "iniciar": {
      const jogo = idValido(corpo.jogo);
      const tamanho = Number(corpo.tamanho) | 0, partes = Number(corpo.partes) | 0;
      if (tamanho <= 0 || tamanho > MAX_TOTAL) throw new ErroHttp(413, "Backup too big (max 60 MB).");
      if (partes <= 0 || partes > Math.ceil(MAX_TOTAL / MAX_PARTE) + 1) throw new ErroHttp(400, "Invalid number of parts.");
      // limpa envios que ficaram pela metade
      await q("delete from saves where usuario_id = $1 and not completo and criado_em < now() - interval '1 hour'", [usuario.id]);
      const s = await um(
        "insert into saves (usuario_id, jogo_id, tamanho, partes, mundos, meta) values ($1, $2, $3, $4, $5, $6) returning id",
        [usuario.id, jogo, tamanho, partes, Number(corpo.mundos) | 0, corpo.meta == null ? null : String(corpo.meta).slice(0, 4000)]
      );
      return { id: s.id };
    }
    case "parte": {
      const s = await saveDoUsuario(corpo.id, usuario);
      const n = Number(corpo.n) | 0;
      const dados = String(corpo.dados || "");
      if (n < 0 || n >= s.partes) throw new ErroHttp(400, "Part out of range.");
      if (!/^[A-Za-z0-9+/=]*$/.test(dados) || dados.length * 0.75 > MAX_PARTE + 4) throw new ErroHttp(400, "Invalid part.");
      await q(
        `insert into save_partes (save_id, n, dados) values ($1, $2, $3)
         on conflict (save_id, n) do update set dados = excluded.dados`,
        [s.id, n, dados]
      );
      return { ok: true };
    }
    case "concluir": {
      const s = await saveDoUsuario(corpo.id, usuario);
      const { c } = await um("select count(*)::int as c from save_partes where save_id = $1", [s.id]);
      if (c !== s.partes) throw new ErroHttp(400, `Missing parts (${c}/${s.partes}).`);
      await q("update saves set completo = true where id = $1", [s.id]);
      // mantém só os últimos backups deste jogo
      await q(
        `delete from saves where usuario_id = $1 and jogo_id = $2 and id not in (
           select id from saves where usuario_id = $1 and jogo_id = $2 and completo order by criado_em desc limit $3)`,
        [usuario.id, s.jogo_id, GUARDAR]
      );
      // and at most MAX_COM_META world backups in all (the oldest go first)
      if (s.meta != null) await q(
        `delete from saves where usuario_id = $1 and meta is not null and completo and id not in (
           select id from saves where usuario_id = $1 and meta is not null and completo order by criado_em desc limit $2)`,
        [usuario.id, MAX_COM_META]
      );
      return { ok: true };
    }
    case "apagar": {
      const s = await saveDoUsuario(corpo.id, usuario);
      await q("delete from saves where id = $1", [s.id]);
      return { ok: true };
    }
  }
  throw new ErroHttp(400, "Unknown action.");
});
