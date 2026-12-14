# Blocário: guia completo do que você precisa fazer

Este texto explica tudo, do zero, na ordem certa. Você não precisa abrir nenhum
outro arquivo para entender. Faça uma etapa por vez; pode parar no fim de
qualquer etapa e continuar outro dia.

**O que já está pronto (eu fiz):** o site inteiro (páginas Jogar e Skins, os 149
jogos, login, amigos, mensagens, backup dos mundos, espaços de anúncio) e o
servidor multiplayer que roda no seu PC. Tudo isso já está guardado no GitHub em
https://github.com/trapporomeu/coal-launcher.

**O que falta (você faz):** criar as contas nos serviços (banco de dados e
hospedagem), colar algumas chaves e ligar o servidor quando quiser jogar com
amigos. São contas no seu nome, por isso só você pode criar.

| Etapa | O que é | Tempo | Custo | Obrigatória? |
|---|---|---|---|---|
| 1 | Ver o site funcionando no seu PC | 10 min | grátis | sim |
| 2 | Banco de dados (Neon) | 10 min | grátis | sim |
| 3 | Colocar o site na internet (Vercel) | 15 min | grátis | sim |
| 4 | Servidor multiplayer no seu PC | 15 min | grátis | só para jogar online com amigos |
| 5 | Login com Google | 15 min | grátis | não |
| 6 | Domínio próprio | 15 min | ~R$ 40/ano | só para anúncios e endereço bonito |
| 7 | Anúncios | dias (análise) | grátis | não |

> ⚠ **Regra de ouro:** algumas etapas geram "chaves" (textos compridos que
> funcionam como senha). Nunca mande essas chaves para ninguém, nem para mim,
> nem coloque em print. Elas só vão em dois lugares: no arquivo `.env.local` do
> seu PC e nas configurações da Vercel.

---

## Antes de começar: como abrir o PowerShell na pasta do projeto

Várias etapas pedem para "rodar um comando". Faça sempre assim:

1. Abra o **Explorador de Arquivos** e vá até a pasta do projeto:
   `C:\Users\Thiago Trappo\Documents\ROMEU\projetos-romeu\projetos\pra-valer\blocario`
2. Clique na **barra de endereço** lá em cima (onde aparece o caminho da pasta),
   apague o que está escrito, digite `powershell` e aperte **Enter**.
3. Abre uma janela azul ou preta. Ela já está "dentro" da pasta do projeto.
   É nela que você digita os comandos e aperta **Enter**.

Para colar um comando no PowerShell: copie o texto e clique com o **botão
direito** dentro da janela (ou Ctrl+V).

---

## Etapa 1 — Ver o site funcionando no seu PC

Serve para você conhecer o site antes de colocar na internet.

1. Abra o PowerShell na pasta do projeto (veja acima).
2. Digite e aperte Enter (só precisa fazer isso **uma vez**; ele baixa as peças
   que o site usa, demora 1 ou 2 minutos):
   ```
   npm install
   ```
3. Agora ligue o site:
   ```
   npm run dev
   ```
   Deve aparecer uma mensagem dizendo que o site está em `http://localhost:8417`.
   **Não feche essa janela** enquanto estiver usando o site.
4. Abra o navegador (Chrome, Edge…) e entre em:
   **http://localhost:8417/play/**
5. Teste à vontade:
   - a lista de jogos, a busca e o filtro de tipo (Classic, Beta, Cliente…);
   - clique num jogo e em **Jogar**;
   - a página **Skins** (no menu de cima): gire o boneco, baixe um PNG, digite
     o nome de um jogador;
   - clique em **Entrar** e crie uma conta de teste.
6. Para desligar o site: volte na janela do PowerShell e aperte **Ctrl+C**.

Nesta etapa as contas ficam num banco de teste guardado só no seu PC (pasta
`.dados-dev`). Pode apagar essa pasta quando quiser; ela some sem estragar nada.

---

## Etapa 2 — Banco de dados de verdade (Neon)

O banco guarda as contas, os amigos, as mensagens e os backups dos mundos. O
Neon tem plano grátis e não pede cartão.

### 2.1 Criar a conta e o banco
1. Entre em **https://neon.tech** e clique em **Sign up**. Pode entrar com a sua
   conta do GitHub ou do Google.
2. Ele pede para criar um projeto:
   - **Project name:** `blocario`
   - **Region (região):** escolha a mais perto do Brasil. Se aparecer
     **São Paulo**, escolha ela; se não, escolha uma dos Estados Unidos (US East).
   - Clique em **Create project**.

### 2.2 Copiar a "connection string" (a chave do banco)
1. No painel do projeto, clique no botão **Connect**.
2. Na janela que abre, deixe ligada a opção **Connection pooling** (se existir).
3. Ele mostra um texto que começa com `postgresql://` e tem `-pooler` no meio.
   Clique no botão de **copiar** ao lado dele.
   Esse texto é a **chave do banco**. Guarde com cuidado.

### 2.3 Colocar a chave no seu PC
1. Abra o PowerShell na pasta do projeto e digite:
   ```
   notepad .env.local
   ```
   O Bloco de Notas pergunta se quer criar o arquivo: clique em **Sim**.
2. Escreva uma linha assim (cole a chave logo depois do `=`, sem espaços e sem
   aspas):
   ```
   DATABASE_URL=postgresql://...cole-aqui-o-resto...
   ```
3. Salve (**Ctrl+S**) e feche o Bloco de Notas.

### 2.4 Criar as tabelas no banco
No PowerShell, na pasta do projeto, digite:
```
npm run db:schema
```
Tem que aparecer **"Pronto: … comandos aplicados no Neon."**
Se aparecer "Falta a DATABASE_URL", o arquivo `.env.local` não foi salvo na
pasta certa ou a linha está escrita errada.

Pronto. Se você ligar o site de novo (`npm run dev`), ele já usa o Neon: as
contas criadas agora ficam no banco de verdade.

> O arquivo `.env.local` **nunca** vai para o GitHub. Eu já deixei ele bloqueado.

---

## Etapa 3 — Colocar o site na internet (Vercel)

A Vercel pega o seu projeto do GitHub e publica na internet. Toda vez que eu
enviar uma mudança para o GitHub, ela atualiza o site sozinha.

### 3.1 Criar a conta
1. Entre em **https://vercel.com** e clique em **Sign Up**.
2. Escolha o plano **Hobby** (o grátis) e escreva seu nome.
3. Clique em **Continue with GitHub** e entre com a sua conta do GitHub
   (a `trapporomeu`). Ele pede autorização: clique em **Authorize**.

### 3.2 Importar o projeto
1. No painel da Vercel, clique em **Add New…** e depois em **Project**.
2. Aparece a lista dos seus repositórios do GitHub. Ao lado de **blocario**,
   clique em **Import**.
   - Se o blocario não aparecer, clique em **Adjust GitHub App Permissions**
     (ou "Configure GitHub App"), dê acesso ao repositório blocario e volte.
3. Na tela de configuração:
   - **Framework Preset:** deixe **Other**.
   - **Root Directory:** deixe como está (`./`).
   - Não mexa em "Build and Output Settings".
4. Abra a parte **Environment Variables** e crie uma variável:
   - **Key (nome):** `DATABASE_URL`
   - **Value (valor):** cole a mesma chave do Neon da etapa 2.
   - Clique em **Add**.
5. Clique em **Deploy** e espere. Pode demorar alguns minutos, porque os jogos
   são grandes (cerca de 3 GB no total).
6. No fim aparece uma tela de parabéns com o endereço do seu site, algo como
   **https://coal-launcher.vercel.app** (ou parecido). Esse é o seu site no ar.
   Mande para os amigos!

### 3.3 Se o deploy der erro
- **Erro falando de tamanho** (size, limit, too large): o plano grátis da
  Vercel pode não aceitar 3 GB de jogos. Copie a mensagem de erro e me mande.
  Eu separo os jogos numa hospedagem própria e deixo o site leve na Vercel.
- **Qualquer outro erro:** copie a mensagem (ou tire print, sem mostrar chaves)
  e me mande.

### 3.4 Quando você mudar uma variável depois
Sempre que criar ou mudar uma variável na Vercel (por exemplo, na etapa 5), o
site só usa o valor novo depois de publicar de novo:
**Project → Deployments →** nos três pontinhos (**⋯**) do primeiro da lista
**→ Redeploy**.

---

## Etapa 4 — Servidor multiplayer no seu PC

Só precisa disso para **jogar online com amigos**. Para jogar sozinho, os 149
jogos funcionam sem servidor.

**Que jogos entram no servidor:** por enquanto, só o **Eaglercraft 26.3** (o
primeiro da lista, o com selo "Novo"). Os outros são para jogar sozinho ou
entram em outros servidores.

### Como funciona (em uma frase)
Na pasta `servidor` do projeto tem um servidor de Minecraft 26.3 (o "Paper") e
uma "ponte". O jogo do navegador não sabe falar direto com o servidor de
Minecraft; a ponte faz a tradução. Os dois rodam no seu PC, então **o PC
precisa ficar ligado** enquanto alguém joga.

### 4.1 Jogar você mesmo no seu PC (primeiro teste)
1. Abra a pasta `servidor` (dentro da pasta do projeto) no Explorador.
2. Dê **dois cliques** em **`ligar-tudo.bat`**. Abrem duas janelas pretas:
   - **"Blocario - servidor Minecraft 26.3"**: espere aparecer uma linha com
     `Done (...)! For help, type "help"` (uns 20 segundos);
   - **"Blocario - ponte WebSocket"**: mostra `Ponte ligada em ws://127.0.0.1:8081`.

   Não feche essas janelas enquanto estiver jogando.
3. Ligue o site no PC (etapa 1: `npm run dev`) e abra:
   **http://localhost:8417/play/jogo.html?id=26-3**
4. Dentro do jogo: **Multiplayer → Proceed → Add Server** (ou Direct Connection).
5. Ao lado do campo de endereço tem um botão escrito **`wss://`**. Clique nele
   até virar **`ws://`**. (No seu próprio PC é `ws://`. Para amigos pela
   internet é `wss://`; veja o 4.2.)
6. No endereço escreva: **`localhost:8081`**
7. Deixe marcado **EaglerX** (já vem assim) e clique em **Done/Join Server**.
   Você entra no mundo.

**Para desligar o servidor:** na janela do servidor, digite `stop` e aperte
Enter (isso salva o mundo). Depois feche a janela da ponte.

### 4.2 Deixar os amigos entrarem pela internet (grátis, com Cloudflare)
O seu site na internet é `https://`, e nesse caso o navegador só deixa o jogo
conectar em endereços seguros (`wss://`). O jeito grátis e simples é o
**túnel da Cloudflare**: ele cria um endereço seguro que aponta para a ponte no
seu PC. Não precisa mexer no roteador e não mostra o seu IP. Não precisa de
conta.

**Preparar (só uma vez):**
1. Entre no site oficial da Cloudflare:
   https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/
2. Na parte de **Windows**, baixe o arquivo **cloudflared-windows-amd64.exe**.
3. Coloque o arquivo dentro da pasta `servidor` e renomeie para
   **`cloudflared.exe`**.

**Toda vez que for jogar com amigos:**
1. Dê dois cliques em **`ligar-tudo.bat`** e espere o servidor ficar pronto
   (como no 4.1).
2. Abra o PowerShell **dentro da pasta `servidor`** (mesmo truque da barra de
   endereço) e rode:
   ```
   .\cloudflared.exe tunnel --url http://localhost:8081
   ```
3. Depois de alguns segundos ele mostra um endereço parecido com:
   `https://palavras-aleatorias.trycloudflare.com`
4. Mande para os amigos **só a parte do meio**, sem `https://`:
   `palavras-aleatorias.trycloudflare.com`
5. Cada amigo abre o seu site (o da Vercel), entra no **Eaglercraft 26.3** e faz:
   **Multiplayer → Proceed → Add Server**, deixa o botão em **`wss://`**, cola o
   endereço e entra.
6. Deixe as três janelas abertas (servidor, ponte e cloudflared) enquanto
   jogarem.

**Atenção:** esse endereço grátis **muda toda vez** que você liga o
cloudflared. A cada sessão de jogo você manda o endereço novo para os amigos.
Para ter um endereço fixo (ex.: `mc.blocario.com.br`) é preciso um domínio
próprio (etapa 6) e uma conta grátis na Cloudflare. Quando chegar lá, me peça
que eu te passo os passos.

### 4.3 Segurança (faça antes de chamar os amigos)
O servidor aceita qualquer nome de jogador (o Eaglercraft não usa conta da
Microsoft). Sem proteção, qualquer pessoa com o endereço entra, até usando o
seu nome. Para deixar entrar só quem você quer:

1. Na **janela do servidor** (a preta do Minecraft), digite e aperte Enter:
   ```
   whitelist on
   ```
2. Para cada amigo, digite (com o nome que ele usa no jogo, em
   **Options → Edit Profile**):
   ```
   whitelist add NomeDoAmigo
   ```
   Faça o mesmo com o seu nome.
3. Para você virar administrador do servidor:
   ```
   op SeuNome
   ```
   (Só faça isso com a whitelist ligada.)

Opcional, mas recomendado depois que o site estiver na Vercel: travar a ponte
para só aceitar jogadores vindos do seu site.
1. Na pasta `servidor`, clique com o botão direito em **`ligar-ponte.bat`** →
   **Editar** (ou "Abrir com" → Bloco de Notas).
2. Ache a linha:
   `rem set ORIGENS=https://seu-dominio.com,http://localhost:8417`
3. Troque por (apague o `rem ` do começo e ponha o endereço do seu site):
   `set ORIGENS=https://SEU-SITE.vercel.app,http://localhost:8417`
4. Salve e ligue de novo o `ligar-tudo.bat`.

A ponte também já limita a 4 conexões por pessoa, para ninguém lotar o servidor.

### 4.4 O que o PC precisa
- Ficar ligado (e sem entrar em suspensão) enquanto as pessoas jogam.
- Uns 3 GB de memória livre para o servidor.
- Internet comum: cada jogador usa pouco; 5 a 10 amigos rodam bem.

### 4.5 Se der erro no jogo
- **"Connection closed … code 1006"** ou **"Could not connect"**:
  a ponte não está ligada; ou, no seu próprio PC, você deixou `wss://`
  (tem que ser `ws://`); ou, pela internet, deixou `ws://` (tem que ser `wss://`).
- **"O servidor está desligado agora"**: a ponte está ligada, mas o servidor
  Minecraft não. Olhe a janela do servidor: ela precisa mostrar o `Done`.
- **"Nome inválido"**: o nome em Edit Profile precisa ter de 3 a 16 letras,
  números ou `_`.
- **"You are not white-listed"**: falta fazer `whitelist add` com o nome
  daquela pessoa.

### 4.6 Depois: servidor fora do seu PC (Oracle Cloud)
Quando quiser que o servidor fique ligado 24 horas sem o seu PC, dá para usar a
**Oracle Cloud** (plano "Always Free", grátis para sempre). Pede um cartão só
para confirmar a identidade. Use um **cartão virtual** e **nunca clique em
"Upgrade to Pay As You Go"**. Quando decidir, me avise que eu preparo um script
que instala tudo lá.

---

## Etapa 5 — Login com Google (opcional)

Sem isso, o login por e-mail e senha já funciona. Com isso, aparece o botão
**"Continuar com Google"**.

### 5.1 Criar o projeto no Google
1. Entre em **https://console.cloud.google.com** com a sua conta Google.
2. Lá em cima, clique no **seletor de projeto** → **Novo projeto**.
   Nome: `Blocario` → **Criar**. Depois selecione esse projeto no seletor.

### 5.2 Tela de consentimento (o que a pessoa vê ao clicar no botão)
1. No menu **☰** → **APIs e serviços** → **Tela de permissão OAuth**
   (em algumas contas aparece como **Google Auth Platform**).
2. Tipo de usuário: **Externo** → Criar.
3. Preencha:
   - nome do app: `Blocário`;
   - e-mail de suporte: o seu;
   - domínio do site: o endereço da Vercel (ex.: `coal-launcher.vercel.app`);
   - link da política de privacidade: `https://SEU-SITE/privacidade.html`;
   - e-mail de contato do desenvolvedor: o seu.
4. Escopos: só os básicos (`openid`, `email`, `profile`). Não adicione outros.
5. Enquanto o app estiver em **Teste**, só entram os e-mails que você colocar
   em **Usuários de teste**. Quando tudo funcionar, clique em
   **Publicar app**, e qualquer pessoa consegue entrar.

### 5.3 Criar as chaves
1. **APIs e serviços** → **Credenciais** → **Criar credenciais** →
   **ID do cliente OAuth**.
2. Tipo de aplicativo: **Aplicativo da Web**.
3. Em **URIs de redirecionamento autorizados**, adicione os dois, exatamente
   assim (trocando pelo endereço do seu site):
   - `https://SEU-SITE.vercel.app/api/google`
   - `http://localhost:8417/api/google`
4. Clique em **Criar**. O Google mostra duas coisas:
   - o **ID do cliente** (termina em `.apps.googleusercontent.com`);
   - a **Chave secreta do cliente** (começa com `GOCSPX-`). Essa é secreta.

### 5.4 Colocar as chaves
- **No seu PC:** abra o `.env.local` (`notepad .env.local` no PowerShell da
  pasta do projeto) e acrescente duas linhas embaixo da que já existe:
  ```
  GOOGLE_CLIENT_ID=cole-o-id-aqui
  GOOGLE_CLIENT_SECRET=cole-a-chave-secreta-aqui
  ```
  Salve. Se o site estava ligado, desligue (Ctrl+C) e ligue de novo
  (`npm run dev`).
- **Na Vercel:** Project → **Settings** → **Environment Variables** → crie as
  duas variáveis com os mesmos nomes e valores → depois faça o **Redeploy**
  (etapa 3.4).

### 5.5 Se der erro
- **"redirect_uri_mismatch"**: o endereço do passo 5.3 não está idêntico ao do
  site. Confira `http` x `https`, `www` e se não sobrou barra no fim.
- **"Acesso bloqueado" / "app não verificado"**: o app ainda está em Teste e o
  seu e-mail não está em "Usuários de teste". Adicione o e-mail ou publique o
  app.

---

## Etapa 6 — Domínio próprio (opcional, pago)

Um domínio é um endereço como `blocario.com.br`. Precisa dele para anúncios
(nenhuma rede aprova `.vercel.app`) e para ter um endereço fixo no servidor.

1. Compre em **https://registro.br** (para `.com.br`, uns R$ 40 por ano).
   Precisa de CPF.
2. Na Vercel: Project → **Settings** → **Domains** → digite o domínio →
   **Add**. A Vercel mostra 1 ou 2 registros (tipo `A` ou `CNAME`) que você
   precisa copiar.
3. No registro.br, entre no domínio → **Editar zona** (ou DNS) e crie os
   registros que a Vercel mostrou. Em algumas horas o site abre pelo domínio
   novo.
4. Se usar login com Google, adicione também o endereço novo nos
   redirecionamentos (etapa 5.3) e na tela de consentimento.

---

## Etapa 7 — Anúncios (opcional)

O site já tem os espaços de anúncio prontos e escondidos. Eles aparecem quando
você liga uma rede de anúncios.

**Antes:** precisa do domínio próprio (etapa 6) e trocar o e-mail de contato na
página de privacidade (`privacidade.html`). É só me dizer qual e-mail que eu
troco.

**Google AdSense (mais fácil para começar):**
1. Entre em **https://adsense.google.com**, cadastre o seu domínio.
2. O Google mostra o seu **ID de editor**, parecido com
   `ca-pub-1234567890123456`.
3. Ele pede para provar que o site é seu: escolha a opção **ads.txt**.
4. **Me mande o ID de editor** (esse não é secreto). Eu coloco no site, crio o
   `ads.txt` e publico.
5. A análise do Google leva de alguns dias a 2 semanas. Depois de aprovado, no
   AdSense: **Anúncios → Por bloco de anúncios → Anúncio de display**. Crie
   três blocos (nomes: `lista`, `lateral`, `abaixoDoJogo`) e me mande o número
   de cada um (aparece como `data-ad-slot="..."`).

**Regras importantes do AdSense (para não ser banido):**
- nunca clique nos seus próprios anúncios nem peça para alguém clicar;
- não pode anúncio numa janela que cobre a tela (o site já respeita isso).

**Para ver onde os anúncios vão aparecer** antes de ter a rede, abra qualquer
página com `?anuncios=teste` no fim do endereço. Exemplo:
`https://SEU-SITE/play/?anuncios=teste`

---

## Coisas para saber no dia a dia

- **Mudanças no site:** é só me pedir. Depois de cada mudança eu envio para o
  GitHub, e a Vercel atualiza o site sozinha em 1 ou 2 minutos.
- **Novos jogos:** coloque o arquivo `.html` do jogo na pasta `games\lista` e
  rode no PowerShell (na pasta do projeto):
  ```
  npm run lista
  ```
  O nome do arquivo vira o nome do jogo na lista. Depois me avise para eu
  enviar para o GitHub (ou me mande o arquivo que eu faço tudo).
- **Backup do mundo do servidor:** o mundo fica em `servidor\mundo`. Copie essa
  pasta para outro lugar de vez em quando (com o servidor desligado).
- **Se perder este guia:** ele fica na pasta do projeto com o nome
  `GUIA-COMPLETO.md` e também no GitHub.
