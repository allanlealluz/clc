import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { auth } from '@/lib/auth';

const VALOR_MAXIMO = 50000; // trava de segurança — ajuste ao seu catálogo

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'É necessário estar autenticado para pagar.' }, { status: 401 });
    }
    if (!process.env.MERCADO_PAGO_ACCESS_TOKEN) {
      return NextResponse.json({ error: 'Gateway de pagamento não configurado.' }, { status: 500 });
    }

    const { valor } = await req.json();
    const valorNumerico = Number(valor);
    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0 || valorNumerico > VALOR_MAXIMO) {
      return NextResponse.json({ error: 'Valor de pagamento inválido.' }, { status: 400 });
    }

    // TODO: quando os pedidos forem persistidos, recalcule valorNumerico a partir
    // do carrinho salvo no servidor — nunca confie só no valor enviado pelo client.

    const response = await fetch('https://api.mercadopago.com/v1/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
        'X-Idempotency-Key': randomUUID(),
      },
      body: JSON.stringify({
        transaction_amount: valorNumerico,
        description: 'Compra CLC Store - Retirada Presencial',
        payment_method_id: 'pix',
        payer: {
          email: session.user.email,
          first_name: session.user.name || 'Cliente',
        },
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ error: 'Não foi possível gerar o Pix. Tente novamente.' }, { status: 502 });
    }

    return NextResponse.json({
      idPagamento: data.id,
      status: data.status,
      pixCopiaECola: data.point_of_interaction.transaction_data.qr_code,
      qrCodeBase64: data.point_of_interaction.transaction_data.qr_code_base64,
    });
  } catch {
    return NextResponse.json({ error: 'Erro interno ao processar pagamento.' }, { status: 500 });
  }
}