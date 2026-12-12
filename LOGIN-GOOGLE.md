# Como ligar o "Continuar com Google"

O código já está pronto. Falta só criar duas chaves no Google Cloud Console
e colocar no servidor. Leva uns 10 minutos.

## 1. Criar o projeto
1. Entre em https://console.cloud.google.com com a sua conta Google.
2. No topo, clique no seletor de projeto → **Novo projeto** → nome `Blocario` → **Criar**.

## 2. Tela de consentimento (o que aparece quando a pessoa clica em "Continuar com Google")
1. Menu ☰ → **APIs e serviços** → **Tela de permissão OAuth** (ou "Google Auth Platform").
2. Tipo de usuário: **Externo**.
3. Preencha: nome do app (`Blocário`), e-mail de suporte, logo (opcional),
   domínio do site, link da política de privacidade (`https://SEU-DOMINIO/privacidade.html`)
   e seu e-mail de contato.
4. Escopos: só precisa de `openid`, `email` e `profile` (os básicos; não exigem verificação do Google).
5. Enquanto estiver em **Teste**, só os e-mails que você adicionar em "Usuários de teste"
   conseguem entrar. Quando estiver tudo certo, clique em **Publicar app**.

## 3. Criar as chaves
1. **APIs e serviços** → **Credenciais** → **Criar credenciais** → **ID do cliente OAuth**.
2. Tipo: **Aplicativo da Web**.
3. **URIs de redirecionamento autorizados** → adicione exatamente:
   - `https://SEU-DOMINIO/api/google`  (o site no ar)
   - `http://localhost:8417/api/google` (para testar no seu computador)
4. **Criar**. O Google mostra o **ID do cliente** (termina em `.apps.googleusercontent.com`)
   e a **Chave secreta do cliente**.

## 4. Colocar as chaves no servidor
- **No seu computador:** no arquivo `.env.local`
  ```
  GOOGLE_CLIENT_ID=123...apps.googleusercontent.com
  GOOGLE_CLIENT_SECRET=GOCSPX-...
  ```
  e rode `npm run dev` de novo.
- **Na Vercel:** Project → Settings → Environment Variables → crie as duas → **Redeploy**.

⚠ A chave secreta é como uma senha: nunca coloque em arquivo que vai para o GitHub
nem mande para ninguém. O `.gitignore` já ignora o `.env.local`.

## Como funciona (resumo)
1. A pessoa clica em "Continuar com Google" → vai para `/api/google` → o site manda para o Google.
2. Ela escolhe a conta → o Google devolve para `/api/google` com um código.
3. O servidor troca o código pelo e-mail e nome da pessoa (direto com o Google).
4. Se já existe conta com aquele e-mail, liga o Google nela. Se não, cria uma conta
   nova com um nome de jogador tirado do nome dela (dá para trocar depois).

## Se der erro
- **"redirect_uri_mismatch"**: o endereço cadastrado no passo 3 não está igual ao do site
  (cuidado com `http` x `https`, `www` e a barra no fim). Se precisar forçar, defina
  `GOOGLE_REDIRECT_URI=https://SEU-DOMINIO/api/google`.
- **"access blocked / app not verified"**: o app ainda está em Teste e o e-mail não
  está nos usuários de teste. Adicione o e-mail ou publique o app.
