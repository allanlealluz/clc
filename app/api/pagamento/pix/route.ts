import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { valor, emailCliente, nomeCliente } = await req.json();

    // Chamada para a API do Gateway de Pagamento (Exemplo Mercado Pago API REST)
    const response = await fetch('https://api.mercadopago.com/v1/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.MERCADO_PAGO_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        transaction_amount: Number(valor),
        description: 'Compra CLC Store - Retirada Presencial',
        payment_method_id: 'pix',
        payer: {
          email: emailCliente,
          first_name: nomeCliente,
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Erro ao gerar Pix no Gateway');
    }

    // Retorna os dados reais do QR Code Pix
    return NextResponse.json({
      idPagamento: data.id,
      status: data.status, // "pending"
      pixCopiaECola: data.point_of_interaction.transaction_data.qr_code,
      qrCodeBase64: data.point_of_interaction.transaction_data.qr_code_base64,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}