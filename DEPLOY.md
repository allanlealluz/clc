# Deploy: Vercel + Firebase Firestore + Stripe

Passo a passo para publicar a CLC Store.

## 1. Firebase (banco de dados)

1. Crie o projeto em <https://console.firebase.google.com> (ex.: `clc-store`).
2. Em **Build → Firestore Database**, crie o banco (modo produção). O app acessa o Firestore somente
   pelo servidor (Firebase Admin SDK), então as regras padrão de negação (`allow read, write: if false`)
   já são o ideal: o cliente nunca fala com o Firestore direto.
3. Em **Configurações do projeto → Contas de serviço → Gerar nova chave privada**, baixe o JSON.
   Dele saem os três valores:
   - `FIREBASE_PROJECT_ID` = `project_id`
   - `FIREBASE_CLIENT_EMAIL` = `client_email`
   - `FIREBASE_PRIVATE_KEY` = `private_key` (cole com os `\n` em uma linha só)

## 2. Stripe (pagamento)

1. Crie a conta em <https://dashboard.stripe.com/register>.
2. Em **Developers → API keys**, copie a **Secret key de teste** (`sk_test_...`) para `STRIPE_SECRET_KEY`.
3. Para Pix: ative o Pix em **Settings → Payments → Payment methods** (disponível para contas no Brasil).
4. Configure o webhook em **Developers → Webhooks → Add endpoint**:
   - URL: `https://SEU-DOMINIO/api/pagamento/stripe/webhook`
   - Eventos: `checkout.session.completed` e `checkout.session.async_payment_succeeded`
   - Copie o **Signing secret** (`whsec_...`) para `STRIPE_WEBHOOK_SECRET`.
5. Para testes locais: `stripe listen --forward-to localhost:3000/api/pagamento/stripe/webhook`.

> O app recusa chave real enquanto `STRIPE_ENV` não for `production` (só teste por padrão).

## 3. Google OAuth

No Google Cloud Console (<https://console.cloud.google.com/apis/credentials>), no client OAuth
"Web application", adicione:
- Origem JavaScript autorizada: `https://SEU-DOMINIO`
- Redirecionamento autorizado: `https://SEU-DOMINIO/api/auth/callback/google`

## 4. Vercel

```bash
vercel login          # no seu terminal
vercel link           # cria/liga o projeto
```

Cadastre as variáveis (ou cole em Project → Settings → Environment Variables):

```bash
vercel env add AUTH_SECRET production
vercel env add AUTH_GOOGLE_ID production
vercel env add AUTH_GOOGLE_SECRET production
vercel env add ADMIN_EMAILS production
vercel env add STRIPE_SECRET_KEY production
vercel env add STRIPE_WEBHOOK_SECRET production
vercel env add STRIPE_ENV production
vercel env add NEXT_PUBLIC_APP_URL production
vercel env add FIREBASE_PROJECT_ID production
vercel env add FIREBASE_CLIENT_EMAIL production
vercel env add FIREBASE_PRIVATE_KEY production
```

E publique:

```bash
vercel deploy --prod
```

## 5. Depois do deploy

- Abra `/admin` logado com um e-mail de `ADMIN_EMAILS` e cadastre os primeiros produtos.
- Faça uma compra de teste (cartão `4242 4242 4242 4242`, validade futura, CVC qualquer) e confirme
  que o pedido aparece em `/pedidos` com status **Pago**.
