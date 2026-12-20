# CLC Store

Loja de retirada presencial construída com Next.js (App Router), NextAuth com login Google,
Firebase Firestore para persistência e Stripe para pagamento (modo de teste por padrão).

**Produção:** <https://clc-store2.vercel.app>

## Funcionalidades

- Catálogo e página de detalhe de produtos
- Carrinho com controle de quantidade (persistido durante a navegação)
- Login com Google (Auth.js / NextAuth)
- Checkout com Stripe Checkout (Pix ou cartão, conforme disponível na conta)
- Pedidos persistidos no Firestore com status (`pendente → pago → pronto → finalizado`)
- Webhook assinado da Stripe para confirmar pagamentos mesmo com a aba fechada
- Painel administrativo (produtos e pedidos) protegido por e-mail de administrador
- Integração alternativa com Mercado Pago (Pix) em `app/api/pagamento/pix`

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · NextAuth 5 (beta) · Firebase Admin SDK · Stripe

## Rodando localmente

```bash
npm install
copy .env.example .env.local   # preencha as variáveis
npm run dev
```

Abra <http://localhost:3000>.

## Variáveis de ambiente

Veja `.env.example`. Resumo:

| Variável | Uso |
| --- | --- |
| `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Login Google (Auth.js) |
| `ADMIN_EMAILS` | E-mails (separados por vírgula) com acesso ao `/admin` |
| `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` | Firestore (Admin SDK) |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_ENV` | Pagamento Stripe |
| `MERCADO_PAGO_ACCESS_TOKEN`, `MERCADO_PAGO_WEBHOOK_SECRET`, `MERCADO_PAGO_ENV` | Pagamento Mercado Pago (opcional) |
| `NEXT_PUBLIC_APP_URL` | URL pública usada nos redirecionamentos de pagamento |

> Por padrão só credenciais de **teste** de pagamento são aceitas. Defina `STRIPE_ENV=production`
> (ou `MERCADO_PAGO_ENV=production`) apenas quando for cobrar de verdade.

## Scripts

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # serve o build
npm run lint    # ESLint
```

## Deploy

Instruções completas em [DEPLOY.md](DEPLOY.md) (Firebase, Stripe, Google OAuth e Vercel).

## Segurança

- Preço total sempre recalculado no servidor a partir do catálogo; o cliente nunca define o valor.
- Pedidos só podem ser consultados pelo próprio usuário; admin exigido no servidor para o painel.
- Firestore acessado somente pelo servidor (Admin SDK).
- Webhooks de pagamento validados por assinatura.
- Chaves de pagamento restritas ao modo de teste por padrão.
