import { redirect } from 'next/navigation';
import Link from 'next/link';
import { auth } from '@/lib/auth';
import { listarPedidosDoUsuario, marcarPedidoPago, type Pedido } from '@/lib/pedidos';
import { getStripe } from '@/lib/stripe';
import LimparCarrinho from '@/components/LimparCarrinho';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';

const STATUS_LABEL: Record<Pedido['status'], string> = {
  pendente: 'Aguardando Pagamento',
  pago: 'Pago',
  pronto: 'Pronto para Retirada',
  finalizado: 'Finalizado',
  cancelado: 'Cancelado',
};

const STATUS_STYLES: Record<Pedido['status'], string> = {
  pendente: 'bg-amber-100 text-amber-800',
  pago: 'bg-sky-100 text-sky-800',
  pronto: 'bg-purple-100 text-purple-800',
  finalizado: 'bg-gray-100 text-gray-700',
  cancelado: 'bg-red-100 text-red-800',
};

export default async function MeusPedidosPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;
  const session = await auth();
  if (!session?.user) redirect('/login');

  // Só confirma o pagamento (e limpa o carrinho) se a Stripe disser que a sessão foi paga.
  let pedidoConfirmado: string | null = null;
  if (session_id) {
    const stripe = getStripe();
    if (stripe) {
      try {
        const sessao = await stripe.checkout.sessions.retrieve(session_id);
        const pedidoId = sessao.metadata?.pedidoId ?? sessao.client_reference_id;
        if (sessao.payment_status === 'paid' && pedidoId) {
          pedidoConfirmado = pedidoId;
          await marcarPedidoPago(pedidoId, String(sessao.payment_intent ?? sessao.id));
        }
      } catch {
        // Sessão inválida ou expirada: não confirma nada.
      }
    }
  }

  const pedidos = await listarPedidosDoUsuario(session.user.id);

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Meus Pedidos</h1>

      {pedidoConfirmado && (
        <>
          <LimparCarrinho />
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-800">
            ✅ Pagamento confirmado! Pedido <strong>#CLC-{pedidoConfirmado.slice(0, 6).toUpperCase()}</strong> registrado e
            estará disponível para retirada em breve.
          </div>
        </>
      )}

      {pedidos === null && (
        <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900">
          Banco de dados não configurado. Configure as variáveis do Firebase para ver seus pedidos.
        </div>
      )}

      {pedidos?.length === 0 && (
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-50 text-3xl">📦</div>
          <p>Você ainda não tem pedidos.</p>
          <Link href="/produtos" className="inline-block rounded-full bg-violet-600 px-5 py-2.5 font-semibold text-white transition hover:bg-violet-700">
            Ver produtos
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {pedidos?.map((ped) => (
          <div key={ped.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <h3 className="font-bold text-gray-900">#CLC-{ped.id.slice(0, 6).toUpperCase()}</h3>
                <p className="text-xs text-gray-500">
                  Realizado em {new Date(ped.criadoEm).toLocaleString('pt-BR')}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[ped.status]}`}>
                {STATUS_LABEL[ped.status]}
              </span>
            </div>

            <ul className="text-sm text-gray-700 space-y-1">
              {ped.itens.map((item, i) => (
                <li key={i} className="flex justify-between">
                  <span>{item.quantidade}x {item.nome}</span>
                  <span>R$ {(item.precoUnitario * item.quantidade).toFixed(2)}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-between text-sm font-bold text-gray-900 border-t pt-3">
              <span>Total</span>
              <span>R$ {ped.valorTotal.toFixed(2)}</span>
            </div>

            <div className="bg-gray-50 p-3 rounded text-xs text-gray-600 border border-gray-200">
              <p className="font-semibold text-gray-800">Endereço para Retirada:</p>
              <p>{ENDERECO_RETIRADA_FIXO.logradouro}, {ENDERECO_RETIRADA_FIXO.bairro} - {ENDERECO_RETIRADA_FIXO.cidade}</p>
              <p className="mt-1 text-gray-500">Apresente o documento com foto e o código do pedido ao retirar.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
