// /api/mensagens   (precisa estar logado; só entre amigos)
//   GET ?com=<id do amigo>&depois=<id da última msg>  -> { mensagens: [{id, minha, texto, criado_em}] }
//   POST { para: <id do amigo>, texto }               -> { mensagem }
import { q, um } from "./_lib/db.js";
import { rota, metodo, ErroHttp, exigirUsuario } from "./_lib/http.js";

async function exigirAmizade(eu, outro) {
  const a = await um(
    "select 1 from amizades where aceita and ((de_id = $1 and para_id = $2) or (de_id = $2 and para_id = $1))",
    [eu, outro]
  );
  if (!a) throw new ErroHttp(403, "Vocês precisam ser amigos para trocar mensagens.");
}

export default rota(async (req, res, corpo) => {
  metodo(req, "GET", "POST");
  const eu = await exigirUsuario(req);

  if (req.method === "GET") {
    const com = Number(req.query.com);
    const depois = Number(req.query.depois) || 0;
    await exigirAmizade(eu.id, com);
    const linhas = await q(
      `select id, de_id = $1 as minha, texto, criado_em from mensagens
        where ((de_id = $1 and para_id = $2) or (de_id = $2 and para_id = $1)) and id > $3
        order by id desc limit 100`,
      [eu.id, com, depois]
    );
    await q("update mensagens set lida = true where de_id = $1 and para_id = $2 and not lida", [com, eu.id]);
    return { mensagens: linhas.reverse().map((m) => ({ id: Number(m.id), minha: !!m.minha, texto: m.texto, criado_em: m.criado_em })) };
  }

  const para = Number(corpo.para);
  await exigirAmizade(eu.id, para);
  const texto = String(corpo.texto || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 500);
  if (!texto) throw new ErroHttp(400, "Mensagem vazia.");
  const ultima = await um("select criado_em from mensagens where de_id = $1 order by id desc limit 1", [eu.id]);
  if (ultima && Date.now() - new Date(ultima.criado_em).getTime() < 800) throw new ErroHttp(429, "Calma! Espere um pouquinho.");
  const m = await um(
    "insert into mensagens (de_id, para_id, texto) values ($1, $2, $3) returning id, texto, criado_em",
    [eu.id, para, texto]
  );
  return { mensagem: { id: Number(m.id), minha: true, texto: m.texto, criado_em: m.criado_em } };
});
