import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { cancelarPedido, criarPedido, registrarPagamentoDoPedido } from '@/lib/pedidos';
import { getStripe } from '@/lib/stripe';
import { validarItens } from '@/lib/validar-itens';

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email || !session.user.id) {
      return NextResponse.json({ error: 'É necessário estar autenticado para pagar.' }, { status: 401 });
    }

    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json({ error: 'Pagamento não configurado.' }, { status: 503 });
    }

    let body: { itens?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: 'Corpo da requisição inválido.' }, { status: 400 });
    }

    const validado = await validarItens(body.itens);
    if (!validado.ok) {
      return NextResponse.json({ error: validado.erro }, { status: 400 });
    }

    const pedidoId = await criarPedido({
      usuarioId: session.user.id,
      usuarioEmail: session.user.email,
      itens: validado.itens,
      valorTotal: validado.valorTotal,
    });
    if (!pedidoId) {
      return NextResponse.json({ error: 'Banco de dados não configurado.' }, { status: 503 });
    }

    const origem = process.env.NEXT_PUBLIC_APP_URL ?? new URL(req.url).origin;

    try {
      const checkout = await stripe.checkout.sessions.create({
        mode: 'payment',
        customer_email: session.user.email,
        client_reference_id: pedidoId,
        metadata: { pedidoId },
        payment_intent_data: { metadata: { pedidoId } },
        line_items: validado.itens.map((item) => ({
          quantity: item.quantidade,
          price_data: {
            currency: 'brl',
            unit_amount: Math.round(item.precoUnitario * 100),
            product_data: { name: item.nome },
          },
        })),
        success_url: `${origem}/pedidos?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origem}/checkout`,
      });

      if (!checkout.url) {
        await cancelarPedido(pedidoId, 'Stripe não retornou URL de pagamento.');
        return NextResponse.json({ error: 'Não foi possível iniciar o pagamento.' }, { status: 502 });
      }

      await registrarPagamentoDoPedido(pedidoId, checkout.id);
      return NextResponse.json({ pedidoId, url: checkout.url });
    } catch {
      await cancelarPedido(pedidoId, 'Falha ao criar a sessão de pagamento.');
      return NextResponse.json({ error: 'Não foi possível iniciar o pagamento.' }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: 'Erro interno ao processar pagamento.' }, { status: 500 });
  }
}
