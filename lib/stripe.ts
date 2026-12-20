import Stripe from 'stripe';

let cached: Stripe | null | undefined;

/**
 * Retorna o cliente Stripe, ou null quando não configurado.
 * Por padrão só chaves de TESTE (sk_test_) são aceitas; para produção defina STRIPE_ENV=production.
 */
export function getStripe(): Stripe | null {
  if (cached !== undefined) return cached;

  const chave = process.env.STRIPE_SECRET_KEY;
  if (!chave) {
    cached = null;
    return cached;
  }

  if (!chave.startsWith('sk_test_') && process.env.STRIPE_ENV !== 'production') {
    console.error('Apenas chaves de teste da Stripe são aceitas. Defina STRIPE_ENV=production para usar uma chave real.');
    cached = null;
    return cached;
  }

  cached = new Stripe(chave);
  return cached;
}
