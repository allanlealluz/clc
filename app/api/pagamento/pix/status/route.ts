import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID de pagamento não informado.' }, { status: 400 });

    const response = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
      headers: { Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}` },
    });
    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json({ error: 'Não foi possível consultar o pagamento.' }, { status: 502 });
    }
    return NextResponse.json({ status: data.status });
  } catch {
    return NextResponse.json({ error: 'Erro interno ao consultar pagamento.' }, { status: 500 });
  }
}