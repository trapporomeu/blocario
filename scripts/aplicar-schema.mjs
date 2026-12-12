// Cria as tabelas no Neon:  DATABASE_URL=... npm run db:schema
// (ou coloque DATABASE_URL no arquivo .env.local e rode só npm run db:schema)
import { existsSync, readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

for (const arq of [".env.local", ".env"]) {
  if (!existsSync(arq)) continue;
  for (const linha of readFileSync(arq, "utf8").split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
if (!process.env.DATABASE_URL) {
  console.error("Falta a DATABASE_URL (pegue no painel do Neon > Connection string).");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);
const comandos = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8")
  .split(/;\s*(?:\r?\n|$)/).map((c) => c.replace(/--.*$/gm, "").trim()).filter(Boolean);
for (const c of comandos) await sql.query(c);
console.log(`Pronto: ${comandos.length} comandos aplicados no Neon.`);
