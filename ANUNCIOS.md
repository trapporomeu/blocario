# Como colocar anúncios no Blocário

O site já tem os espaços prontos. Você só precisa escolher **quem** vai mostrar
os anúncios (a "rede de anúncios"), ser aprovado e colar uns códigos em
`assets/js/anuncios-config.js`.

## 0. Antes de tudo
- **Domínio próprio** (ex.: `blocario.com.br`). Nenhuma rede aprova `algo.vercel.app`.
  Registro.br custa ~R$ 40/ano para `.com.br`. Depois, ligue o domínio na Vercel
  em *Project → Settings → Domains*.
- **Site no ar com conteúdo** e a página `privacidade.html` (já está pronta;
  só troque o e-mail de contato no fim dela).
- Para ver onde os anúncios vão aparecer, abra qualquer página com `?anuncios=teste`:
  `seusite.com/play/?anuncios=teste` e `seusite.com/play/jogo.html?id=26-3&anuncios=teste`.

## Os espaços que existem
| nome          | onde                                   | tamanho |
|---------------|----------------------------------------|---------|
| `lista`       | embaixo da lista de versões            | 728×90 (celular 320×100) |
| `lateral`     | faixa à direita, só em telas bem largas | 160×600 |
| `abaixoDoJogo`| embaixo do jogo                        | 728×90 (celular 320×100) |
| `antesDoJogo` | janelinha "Iniciando jogo…" (igual à do eaglercraft.com) | 300×250 |

## Opção A — Google AdSense (mais fácil de começar)
1. Entre em https://adsense.google.com com uma conta Google e cadastre o seu domínio.
2. O Google mostra um código parecido com `ca-pub-1234567890123456`. Esse é o seu
   **ID de editor**. Cole em `adsense.cliente`.
3. Ele pede para você provar que o site é seu. Escolha a opção **ads.txt**:
   copie `ads.txt.exemplo` para um arquivo chamado `ads.txt` na raiz do site,
   troque o número pelo seu e publique. Confira abrindo `seusite.com/ads.txt`.
4. Mude `provedor` para `"adsense"` e publique. A análise do Google leva de alguns dias a 2 semanas.
5. Depois de aprovado: *Anúncios → Por bloco de anúncios → Anúncio de display*.
   Crie um bloco para cada espaço (`lista`, `lateral`, `abaixoDoJogo`). Cada bloco
   tem um `data-ad-slot="1234567890"`. Cole o número em `adsense.slots`.

```js
window.BLOCARIO_ANUNCIOS = {
  provedor: "adsense",
  adsense: {
    cliente: "ca-pub-1234567890123456",
    slots: { lista: "1111111111", lateral: "2222222222", abaixoDoJogo: "3333333333" }
  },
  ...
};
```

⚠ O AdSense **não permite** anúncio dentro de janela que cobre a tela (o
"antesDoJogo"). Por isso esse espaço fica desligado com AdSense. **Não** tente
forçar: dá banimento da conta.

⚠ Também é proibido clicar nos próprios anúncios ou pedir para clicarem.

## Opção B — NitroPay (a que o eaglercraft.com usa)
É uma rede focada em sites de jogos. Paga melhor que o AdSense nesse tipo de
site e permite o anúncio de vídeo antes do jogo.
1. Peça para entrar em https://nitropay.com (botão de *Apply* / *Sign up*).
   Eles costumam exigir um número mínimo de visitas por mês. Se ainda não tiver,
   comece com o AdSense e troque depois.
2. Aprovado, no painel deles você recebe o **Site ID** (um número). Cole em
   `nitropay.siteId` e mude `provedor` para `"nitropay"`.
3. Coloque no `ads.txt` as linhas que o painel da NitroPay mandar.
4. `antesDoJogoSegundos` controla quanto tempo até liberar o botão "Pular".

## LGPD / cookies
Redes de anúncio usam cookies. Para visitantes do Brasil e da Europa:
- AdSense: em *Privacidade e mensagens* ative a mensagem de consentimento do
  próprio Google (ele mostra o aviso de cookies sozinho, sem código extra).
- NitroPay: tem um aviso de consentimento embutido; ative no painel deles.

## Dicas para não ficar chato (você disse que odeia anúncio ruim 😅)
- Comece só com `abaixoDoJogo` e `lista`. Ligue `antesDoJogo` só se precisar.
- Não use anúncio que toca som sozinho nem pop-up.
- Quem tiver bloqueador de anúncio continua jogando normal (o espaço só some).
