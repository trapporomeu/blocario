# Blocário

Painel para hospedar e jogar builds do Eaglercraft no navegador, com conta
(e-mail/senha ou Google), amigos e mensagens, backup dos mundos na nuvem
(banco Neon) e espaços para anúncios.

```
index.html               → página inicial (destaques, mais jogados, épocas, skins, perguntas)
play/index.html          → lista de versões
play/jogo.html           → tela do jogo (barra de controles, nuvem, anúncios)
privacidade.html         → política de privacidade (exigida pelo AdSense / LGPD)
games/jogos.js           → catálogo: edite aqui para adicionar/remover jogos
games/<pasta>/           → cada build do Eaglercraft (ex.: games/26.3/index.html)
assets/js/conta.js       → login, cadastro, avisos (usado nas duas páginas)
assets/js/nuvem.js       → backup dos mundos (lê/grava o IndexedDB do jogo)
assets/js/jogo.js        → lógica da tela do jogo
assets/js/barra-jogo.js  → barra DENTRO do jogo (conta, link, Amigos, Mensagens); no 26.3 vem no HTML do jogo,
                           nos outros o jogo.js coloca no "modo simples" (botão no canto)
assets/css/barra-jogo.css → visual dessa barra
skins/index.html           → página Skins (galeria, visor 3D, baixar PNG, skin de jogador, PNG próprio)
assets/js/skins-gerador.js → as skins do Blocário, desenhadas por código no formato 64x64
assets/js/skin3d.js        → visor 3D feito com CSS 3D (girar com mouse/dedo, andar)
assets/js/anuncios-config.js → ONDE VOCÊ LIGA OS ANÚNCIOS (veja ANUNCIOS.md)
servidores/index.html      → página Servidores (lista, votos, cadastro; o "online" é perguntado pelo navegador)
assets/js/servidores.js    → lógica dessa página
noticias/noticias.js       → AS NOTÍCIAS: para publicar uma, coloque um bloco novo no topo deste arquivo
assets/js/rodape.js        → o rodapé de todas as páginas (colunas e escolha de idioma)
assets/js/idioma.js        → troca o idioma do site (português, inglês, espanhol)
assets/js/traducoes.js     → AS TRADUÇÕES: texto em português → [inglês, espanhol]; acrescente aqui os textos novos
noticias/index.html        → página Notícias
mundos/index.html          → página Mundos (mundos compartilhados ao vivo; api/mundos.js, cada anúncio dura 6 h)
assets/js/mundos.js        → lógica dessa página
downloads/index.html       → página Downloads (baixar os jogos para jogar sem internet; assets/js/downloads.js)
guia/index.html            → página Como jogar
creditos/index.html        → página Créditos
termos/index.html          → página Termos de uso
scripts/nome-do-jogo.mjs   → organiza o nome dos jogos a partir do nome do arquivo
api/                     → funções do servidor (Vercel): conta, google, amigos, mensagens, saves, stats, servidores
api/_lib/migracoes.js    → cria sozinho as tabelas novas (servidores, votos, "jogando agora")
db/schema.sql            → tabelas do banco
dev-server.mjs           → servidor para testar no seu computador
```

## Rodar no seu computador
```
npm install
npm run dev
```
Abra http://localhost:8417/play/ — sem configurar nada, ele usa um banco local
de teste (pasta `.dados-dev`, pode apagar quando quiser).

Para testar já com o Neon, crie um arquivo `.env.local` com
`DATABASE_URL=...` (veja `.env.example`).

## Banco de dados Neon
1. Crie uma conta em https://neon.tech (tem plano grátis) e um projeto.
2. Em **Connect**, copie a *connection string* (a com `-pooler` no endereço).
3. No seu computador: crie `.env.local` com `DATABASE_URL=<a string>` e rode
   `npm run db:schema` (cria as tabelas).
4. Na Vercel: **Project → Settings → Environment Variables** → `DATABASE_URL`.
   (Ou instale o Neon pela aba **Storage/Marketplace** da Vercel, que já cria a variável.)

Nunca coloque a `DATABASE_URL` dentro de arquivos que vão para o GitHub.

## O que o banco guarda
| tabela      | para quê |
|-------------|----------|
| usuarios    | nome de jogador, e-mail, senha (scrypt, nunca a senha pura) ou ID do Google |
| sessoes     | login (cookie httpOnly de 30 dias) |
| saves / save_partes | backups dos mundos (últimos 3 por jogo, até 60 MB cada) |
| amizades    | pedidos e amizades |
| mensagens   | mensagens privadas entre amigos |
| partidas    | estatísticas: quem jogou o quê e por quanto tempo |

## Adicionar um jogo
Jeito rápido: coloque o arquivo `.html` em `games/lista/` e rode `npm run lista`.
O nome que aparece no site é montado a partir do nome do arquivo, sempre no mesmo padrão
(`eaglercraft_26.3.html` → "Eaglercraft 26.3", `Classic 0.30-JS.html` → "Eaglercraft Classic 0.30 (JS)").
Se a regra errar algum, corrija em `CASOS_ESPECIAIS` no começo de `scripts/nome-do-jogo.mjs`.

Jeito com página própria:
1. Copie o HTML do jogo para `games/<nome>/index.html`.
2. Adicione um item em `games/jogos.js` com `pasta: "games/<nome>/"`.
3. Capas: `assets/capas/<nome>.jpg` (veja `assets/capas/LEIA-ME.txt`).

## Publicar (Vercel)
1. Suba a pasta para um repositório no GitHub.
   ⚠ O jogo 26.3 tem ~79 MB. O GitHub avisa acima de 50 MB e recusa acima de 100 MB.
   Se um jogo passar de 100 MB, use Git LFS ou hospede só os jogos num
   Cloudflare R2 / Bunny e mude o `pasta` para a URL completa
   (aí o backup na nuvem não funciona para esse jogo, porque o jogo fica em outro domínio).
2. Na Vercel: **Add New → Project →** escolha o repositório → Deploy.
3. Configure a `DATABASE_URL` (passo acima) e faça *Redeploy*.

## Login com Google
Veja **LOGIN-GOOGLE.md**.

## Anúncios
Veja **ANUNCIOS.md**.
