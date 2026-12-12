// Tabelas e colunas novas (v3: servidores e "jogando agora").
// Estão também em db/schema.sql, mas são criadas aqui sozinhas na primeira vez que a
// API precisa delas: assim ninguém precisa rodar o  npm run db:schema  de novo no Neon.
import { q } from "./db.js";

const COMANDOS = [
  `create table if not exists servidores (
     id          serial primary key,
     nome        text not null,
     endereco    text not null,
     versao      text not null,
     descricao   text not null default '',
     dono_id     integer not null references usuarios(id) on delete cascade,
     criado_em   timestamptz not null default now()
   )`,
  `create unique index if not exists servidores_endereco_unico on servidores (lower(endereco))`,
  `create table if not exists votos_servidor (
     servidor_id integer not null references servidores(id) on delete cascade,
     usuario_id  integer not null references usuarios(id) on delete cascade,
     dia         date not null default current_date,
     primary key (servidor_id, usuario_id, dia)
   )`,
  `create index if not exists votos_servidor_dia on votos_servidor (dia)`,
  `alter table partidas add column if not exists visto_em timestamptz`,
  `create index if not exists partidas_visto on partidas (visto_em)`
];

let pronto = null;
export function garantirTabelas() {
  pronto ||= (async () => { for (const c of COMANDOS) await q(c); })()
    .catch((e) => { pronto = null; throw e; });
  return pronto;
}
