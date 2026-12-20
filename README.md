<p align="center">
  <img src="app/icon.png" alt="Logo CLC" width="120" height="120" />
</p>

<h1 align="center">CLC Utilidades e Acessórios</h1>

<p align="center">Beleza, praticidade e estilo em um só lugar.</p>

<p align="center">
  <a href="https://clc-store2.vercel.app"><img alt="Site" src="https://img.shields.io/badge/site-clc--store2.vercel.app-e11d48?logo=vercel&logoColor=white" /></a>
  <a href="https://github.com/allanlealluz/clc/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/allanlealluz/clc/actions/workflows/ci.yml/badge.svg" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs" />
  <img alt="React" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Firestore-ffca28?logo=firebase&logoColor=black" />
  <img alt="Stripe" src="https://img.shields.io/badge/Stripe-teste-635bff?logo=stripe&logoColor=white" />
</p>

![Banner CLC](public/banner.png)

## Sobre

Loja de utilidades e acessórios com **retirada presencial**: catálogo, carrinho, login com Google,
pagamento online e painel administrativo. O preço é sempre recalculado no servidor e os pedidos
ficam persistidos no Firestore.

**Produção:** <https://clc-store2.vercel.app>

## Funcionalidades

- 🛍️ Catálogo e página de detalhe de produtos (Firestore com catálogo padrão)
- 🛒 Carrinho com controle de quantidade, persistido durante a navegação
- 🔐 Login com Google (Auth.js / NextAuth)
- 💳 Checkout com Stripe (Pix ou cartão, conforme disponível na conta)
- 📦 Pedidos no Firestore com status `pendente → pago → pronto → finalizado`
- 🔔 Webhook assinado da Stripe: confirma o pagamento mesmo com a aba fechada
- 🧾 Página "Meus Pedidos" com histórico do usuário
- 🛠️ Painel administrativo (`/admin`) protegido por e-mail de administrador
- 🎨 Identidade visual própria (Tailwind CSS 4)

## Stack

| Camada | Tecnologia |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19 + Tailwind CSS 4 |
| Linguagem | TypeScript |
| Autenticação | NextAuth 5 (Google) |
| Banco | Firebase Firestore (Admin SDK) |
| Pagamento | Stripe (modo de teste por padrão) |
| Deploy | Vercel |

## Rodando localmente

```bash
npm install
copy .env.example .env.local   # preencha as variáveis
npm run dev
```

Abra <http://localhost:3000>.

## Variáveis de ambiente

Veja [`.env.example`](.env.example). Resumo:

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

## Estrutura

```
app/
  api/pagamento/        rotas de pagamento (Stripe, Mercado Pago e webhooks)
  admin/                painel administrativo
  produtos/             catálogo e detalhe
  pedidos/              pedidos do usuário
  carrinho/ checkout/   fluxo de compra
components/             componentes de UI
context/                carrinho e sessão
lib/                    firebase, catálogo, pedidos, stripe e validação de itens
proxy.ts                middleware de proteção do /admin
```

## Scripts

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # serve o build
npm run lint    # ESLint
```

## Deploy

Instruções completas em [DEPLOY.md](DEPLOY.md): Firebase, Stripe, Google OAuth e Vercel.
Todo push na `main` publica automaticamente na Vercel.

## Segurança

- Preço total sempre recalculado no servidor a partir do catálogo; o cliente nunca define o valor.
- Pedidos só podem ser consultados pelo próprio usuário; admin exigido no servidor para o painel.
- Firestore acessado somente pelo servidor (Admin SDK), com regras de negação ao cliente.
- Webhooks de pagamento validados por assinatura.
- Chaves de pagamento restritas ao modo de teste por padrão.
