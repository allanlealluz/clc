import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { marcarPedidoPago } from '@/lib/pedidos';

/**
 * Webhook da Stripe: confirma o pagamento mesmo se o usuário fechar a aba.
 * A assinatura é validada com STRIPE_WEBHOOK_SECRET (nunca confie no corpo sem verificar).
 */
export async function POST(req: Request) {
  const stripe = getStripe();
  const segredo = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !segredo) {
    return NextResponse.json({ error: 'Webhook não configurado.' }, { status: 503 });
  }

  const assinatura = req.headers.get('stripe-signature');
  if (!assinatura) {
    return NextResponse.json({ error: 'Assinatura ausente.' }, { status: 400 });
  }

  const payload = await req.text();
  let evento: Stripe.Event;
  try {
    evento = stripe.webhooks.constructEvent(payload, assinatura, segredo);
  } catch {
    return NextResponse.json({ error: 'Assinatura inválida.' }, { status: 401 });
  }

  try {
    if (
      evento.type === 'checkout.session.completed' ||
      evento.type === 'checkout.session.async_payment_succeeded'
    ) {
      const sessao = evento.data.object as Stripe.Checkout.Session;
      const pedidoId = sessao.metadata?.pedidoId ?? sessao.client_reference_id;
      // Pix e outros métodos assíncronos só confirmam depois (async_payment_succeeded).
      const pago = sessao.payment_status === 'paid' || evento.type === 'checkout.session.async_payment_succeeded';
      if (pedidoId && pago) {
        await marcarPedidoPago(pedidoId, String(sessao.payment_intent ?? sessao.id));
      }
    }
  } catch (erro) {
    console.error('Falha ao processar webhook da Stripe.', erro);
    return NextResponse.json({ error: 'Falha ao processar evento.' }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
