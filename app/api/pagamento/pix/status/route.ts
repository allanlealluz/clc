import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { buscarPedido, marcarPedidoPago } from '@/lib/pedidos';

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email || !session.user.id) {
      return NextResponse.json({ error: 'É necessário estar autenticado para consultar o pagamento.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id || !/^\d{1,32}$/.test(id)) {
      return NextResponse.json({ error: 'ID de pagamento inválido.' }, { status: 400 });
    }

    const response = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
      headers: { Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}` },
    });
    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ error: 'Não foi possível consultar o pagamento.' }, { status: 502 });
    }

    // O pagamento só pode ser consultado pelo usuário dono do pedido ou pelo e-mail pagador.
    const pedidoId = typeof data.external_reference === 'string' ? data.external_reference : null;
    const pedido = pedidoId ? await buscarPedido(pedidoId) : null;
    const donoPorPedido = !!pedido && pedido.usuarioId === session.user.id;
    const donoPorEmail =
      typeof data.payer?.email === 'string' &&
      data.payer.email.toLowerCase() === session.user.email.toLowerCase();
    if (!donoPorPedido && !donoPorEmail) {
      return NextResponse.json({ error: 'Pagamento não encontrado.' }, { status: 403 });
    }

    if (pedidoId && data.status === 'approved') {
      await marcarPedidoPago(pedidoId, String(data.id));
    }

    return NextResponse.json({ status: data.status, pedidoId });
  } catch {
    return NextResponse.json({ error: 'Erro interno ao consultar pagamento.' }, { status: 500 });
  }
}
