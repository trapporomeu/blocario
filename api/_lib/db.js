// Conexão com o banco.
// - Com DATABASE_URL (Vercel + Neon): usa o driver HTTP do Neon.
// - Sem DATABASE_URL (no seu computador): usa o PGlite, um Postgres que roda
//   dentro do Node e grava em ./.dados-dev. O SQL é o mesmo nos dois.
import { readFile } from "node:fs/promises";

let consultar = null;

async function iniciar() {
  if (process.env.DATABASE_URL) {
    const { neon } = await import("@neondatabase/serverless");
    const sql = neon(process.env.DATABASE_URL);
    return (texto, params) => sql.query(texto, params);
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite(process.env.PGLITE_DIR || "./.dados-dev");
  const schema = await readFile(new URL("../../db/schema.sql", import.meta.url), "utf8");
  await db.exec(schema);
  console.log("[db] usando PGlite local (./.dados-dev). Defina DATABASE_URL para usar o Neon.");
  return async (texto, params) => (await db.query(texto, params)).rows;
}

let iniciando = null;
export async function q(texto, params = []) {
  if (!consultar) consultar = await (iniciando ||= iniciar());
  return consultar(texto, params);
}

export async function um(texto, params = []) {
  const linhas = await q(texto, params);
  return linhas[0] || null;
}
