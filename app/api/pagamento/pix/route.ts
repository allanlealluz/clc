import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { auth } from '@/lib/auth';
import { cancelarPedido, criarPedido, registrarPagamentoDoPedido } from '@/lib/pedidos';
import { validarItens } from '@/lib/validar-itens';

function tokenDePagamento(): { token: string } | { erro: NextResponse } {
  const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!token) {
    return { erro: NextResponse.json({ error: 'Gateway de pagamento não configurado.' }, { status: 500 }) };
  }
  // Por padrão só credenciais de TESTE do Mercado Pago são aceitas.
  // Para cobrar de verdade, configure MERCADO_PAGO_ENV=production.
  if (process.env.MERCADO_PAGO_ENV !== 'production' && !token.startsWith('TEST-')) {
    return {
      erro: NextResponse.json(
        { error: 'Apenas credenciais de teste do Mercado Pago são aceitas. Use um token TEST- ou defina MERCADO_PAGO_ENV=production.' },
        { status: 500 }
      ),
    };
  }
  return { token };
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email || !session.user.id) {
      return NextResponse.json({ error: 'É necessário estar autenticado para pagar.' }, { status: 401 });
    }

    const credencial = tokenDePagamento();
    if ('erro' in credencial) return credencial.erro;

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

    // O pedido é a fonte de verdade no servidor; o Pix referencia o pedido.
    const pedidoId = await criarPedido({
      usuarioId: session.user.id,
      usuarioEmail: session.user.email,
      itens: validado.itens,
      valorTotal: validado.valorTotal,
    });
    if (!pedidoId) {
      return NextResponse.json({ error: 'Banco de dados não configurado.' }, { status: 503 });
    }

    const response = await fetch('https://api.mercadopago.com/v1/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${credencial.token}`,
        'X-Idempotency-Key': randomUUID(),
      },
      body: JSON.stringify({
        transaction_amount: validado.valorTotal,
        description: 'Compra CLC Store - Retirada Presencial',
        payment_method_id: 'pix',
        external_reference: pedidoId,
        payer: {
          email: session.user.email,
          first_name: session.user.name || 'Cliente',
        },
      }),
    });

    const data = await response.json();
    const qrData = data.point_of_interaction?.transaction_data;

    if (!response.ok || !qrData?.qr_code) {
      await cancelarPedido(pedidoId, 'Falha ao gerar o Pix.');
      return NextResponse.json({ error: 'Não foi possível gerar o Pix. Tente novamente.' }, { status: 502 });
    }

    await registrarPagamentoDoPedido(pedidoId, String(data.id));

    return NextResponse.json({
      pedidoId,
      idPagamento: data.id,
      status: data.status,
      pixCopiaECola: qrData.qr_code,
      qrCodeBase64: qrData.qr_code_base64,
    });
  } catch {
    return NextResponse.json({ error: 'Erro interno ao processar pagamento.' }, { status: 500 });
  }
}
