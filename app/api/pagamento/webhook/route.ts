import { NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import { marcarPedidoPago } from '@/lib/pedidos';

interface CorpoWebhook {
  type?: string;
  action?: string;
  data?: { id?: string | number };
}

/**
 * Webhook do Mercado Pago: confirma o pagamento mesmo se o usuário fechar a aba.
 * A assinatura é validada com MERCADO_PAGO_WEBHOOK_SECRET (assinatura secreta do painel).
 */
export async function POST(req: Request) {
  try {
    const secret = process.env.MERCADO_PAGO_WEBHOOK_SECRET;
    if (!secret) {
      return NextResponse.json({ error: 'Webhook não configurado.' }, { status: 503 });
    }

    const url = new URL(req.url);
    let body: CorpoWebhook = {};
    try {
      body = (await req.json()) as CorpoWebhook;
    } catch {
      // Notificações podem chegar sem corpo JSON; os dados vêm da query string.
    }

    const dataId = url.searchParams.get('data.id') ?? (body.data?.id != null ? String(body.data.id) : '');
    const xRequestId = req.headers.get('x-request-id') ?? '';
    const xSignature = req.headers.get('x-signature') ?? '';

    const partes = new Map(
      xSignature
        .split(',')
        .map((p) => p.split('=').map((s) => s.trim()))
        .filter((p): p is [string, string] => p.length === 2)
    );
    const ts = partes.get('ts');
    const v1 = partes.get('v1');
    if (!ts || !v1 || !dataId) {
      return NextResponse.json({ error: 'Assinatura inválida.' }, { status: 401 });
    }

    const manifesto = `id:${dataId};request-id:${xRequestId};ts:${ts};`;
    const esperado = Buffer.from(createHmac('sha256', secret).update(manifesto).digest('hex'));
    const recebido = Buffer.from(v1);
    if (esperado.length !== recebido.length || !timingSafeEqual(esperado, recebido)) {
      return NextResponse.json({ error: 'Assinatura inválida.' }, { status: 401 });
    }

    const tipo = body.type ?? url.searchParams.get('type');
    if (tipo !== 'payment') {
      return NextResponse.json({ ok: true });
    }

    const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
    if (!token) return NextResponse.json({ ok: false }, { status: 503 });

    const resposta = await fetch(`https://api.mercadopago.com/v1/payments/${encodeURIComponent(dataId)}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!resposta.ok) return NextResponse.json({ ok: false }, { status: 502 });

    const pagamento = await resposta.json();
    const pedidoId = typeof pagamento.external_reference === 'string' ? pagamento.external_reference : null;
    if (pedidoId && pagamento.status === 'approved') {
      await marcarPedidoPago(pedidoId, String(pagamento.id));
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
