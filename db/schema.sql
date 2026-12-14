-- Esquema do banco do Blocário (Postgres / Neon).
-- Pode rodar quantas vezes quiser: só cria o que ainda não existe.

-- contas
create table if not exists usuarios (
  id          serial primary key,
  nome        text not null,
  senha_hash  text not null,
  criado_em   timestamptz not null default now(),
  visto_em    timestamptz not null default now()
);
create unique index if not exists usuarios_nome_unico on usuarios (lower(nome));

-- sessões de login (o navegador guarda só o token; aqui fica o hash dele)
create table if not exists sessoes (
  token_hash  text primary key,
  usuario_id  integer not null references usuarios(id) on delete cascade,
  criado_em   timestamptz not null default now(),
  expira_em   timestamptz not null
);
create index if not exists sessoes_usuario on sessoes (usuario_id);

-- backups dos mundos na nuvem (o arquivo vai em partes, por causa do
-- limite de 4,5 MB por requisição da Vercel)
create table if not exists saves (
  id          serial primary key,
  usuario_id  integer not null references usuarios(id) on delete cascade,
  jogo_id     text not null,
  tamanho     integer not null,
  partes      integer not null,
  mundos      integer not null default 0,
  completo    boolean not null default false,
  criado_em   timestamptz not null default now()
);
create index if not exists saves_usuario_jogo on saves (usuario_id, jogo_id, criado_em desc);

create table if not exists save_partes (
  save_id     integer not null references saves(id) on delete cascade,
  n           integer not null,
  dados       text not null,          -- base64
  primary key (save_id, n)
);

-- chat do site (uma sala por jogo)
create table if not exists chat (
  id          bigserial primary key,
  sala        text not null,
  usuario_id  integer not null references usuarios(id) on delete cascade,
  texto       text not null,
  criado_em   timestamptz not null default now()
);
create index if not exists chat_sala on chat (sala, id desc);

-- partidas (para o "Popular" e para o "você jogou X vezes")
create table if not exists partidas (
  id          bigserial primary key,
  jogo_id     text not null,
  usuario_id  integer references usuarios(id) on delete set null,
  inicio      timestamptz not null default now(),
  segundos    integer not null default 0
);
create index if not exists partidas_jogo on partidas (jogo_id, inicio desc);

-- ---------- v2: login com e-mail e com Google ----------
alter table usuarios add column if not exists email     text;
alter table usuarios add column if not exists google_id text;
alter table usuarios alter column senha_hash drop not null;   -- quem entra só pelo Google não tem senha
create unique index if not exists usuarios_email_unico  on usuarios (lower(email)) where email is not null;
create unique index if not exists usuarios_google_unico on usuarios (google_id)   where google_id is not null;

-- amigos (como o "Friends" do eaglercraft.com)
create table if not exists amizades (
  de_id       integer not null references usuarios(id) on delete cascade,  -- quem pediu
  para_id     integer not null references usuarios(id) on delete cascade,  -- quem recebeu
  aceita      boolean not null default false,
  criado_em   timestamptz not null default now(),
  primary key (de_id, para_id),
  check (de_id <> para_id)
);
create index if not exists amizades_para on amizades (para_id);

-- mensagens privadas entre amigos (como o "Messages")
create table if not exists mensagens (
  id          bigserial primary key,
  de_id       integer not null references usuarios(id) on delete cascade,
  para_id     integer not null references usuarios(id) on delete cascade,
  texto       text not null,
  lida        boolean not null default false,
  criado_em   timestamptz not null default now()
);
create index if not exists mensagens_par on mensagens (least(de_id, para_id), greatest(de_id, para_id), id desc);
create index if not exists mensagens_nao_lidas on mensagens (para_id) where not lida;

-- ---------- v3: servidores e "jogando agora" ----------
-- (a API também cria isto sozinha: api/_lib/migracoes.js)
create table if not exists servidores (
  id          serial primary key,
  nome        text not null,
  endereco    text not null,          -- wss://...
  versao      text not null,
  descricao   text not null default '',
  dono_id     integer not null references usuarios(id) on delete cascade,
  criado_em   timestamptz not null default now()
);
create unique index if not exists servidores_endereco_unico on servidores (lower(endereco));

-- um voto por servidor, por conta, por dia
create table if not exists votos_servidor (
  servidor_id integer not null references servidores(id) on delete cascade,
  usuario_id  integer not null references usuarios(id) on delete cascade,
  dia         date not null default current_date,
  primary key (servidor_id, usuario_id, dia)
);
create index if not exists votos_servidor_dia on votos_servidor (dia);

alter table partidas add column if not exists visto_em timestamptz;   -- último sinal de vida
create index if not exists partidas_visto on partidas (visto_em);

-- v4: mundos compartilhados (também criados sozinhos por api/_lib/migracoes.js)
create table if not exists mundos (
  id          serial primary key,
  nome        text not null,
  versao      text not null,
  modo        text not null,
  codigo      text not null,
  servidor    text not null default '',
  descricao   text not null default '',
  dono_id     integer not null references usuarios(id) on delete cascade,
  criado_em   timestamptz not null default now(),
  expira_em   timestamptz not null
);
create index if not exists mundos_expira on mundos (expira_em);

-- ---------- v5: CoalLauncher world backups ----------
alter table saves add column if not exists meta text;
