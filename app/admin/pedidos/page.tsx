import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { avancarStatusPedido, listarTodosPedidos, type Pedido } from '@/lib/pedidos';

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

async function avancar(formData: FormData) {
  'use server';
  const session = await auth();
  if (!session?.user?.isAdmin) return;

  const id = String(formData.get('id') ?? '');
  if (!id) return;
  await avancarStatusPedido(id);
  revalidatePath('/admin/pedidos');
}

export default async function AdminPedidosPage() {
  const pedidos = await listarTodosPedidos();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Pedidos</h1>

      {pedidos === null && (
        <div className="p-6 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-900">
          Banco de dados não configurado. Configure as variáveis do Firebase para gerenciar pedidos.
        </div>
      )}

      {pedidos?.length === 0 && (
        <div className="p-6 bg-white border border-gray-200 rounded-lg text-sm text-gray-600">
          Nenhum pedido registrado ainda.
        </div>
      )}

      {pedidos && pedidos.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-200 text-sm text-gray-600">
                <th className="p-4 font-semibold">Pedido</th>
                <th className="p-4 font-semibold">Cliente</th>
                <th className="p-4 font-semibold">Data</th>
                <th className="p-4 font-semibold">Total</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 text-sm hover:bg-gray-50">
                  <td className="p-4 font-medium text-gray-900">#CLC-{p.id.slice(0, 6).toUpperCase()}</td>
                  <td className="p-4 text-gray-600">{p.usuarioEmail}</td>
                  <td className="p-4 text-gray-600">{new Date(p.criadoEm).toLocaleDateString('pt-BR')}</td>
                  <td className="p-4 text-gray-600">R$ {p.valorTotal.toFixed(2)}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[p.status]}`}>
                      {STATUS_LABEL[p.status]}
                    </span>
                  </td>
                  <td className="p-4">
                    {(p.status === 'pago' || p.status === 'pronto') && (
                      <form action={avancar}>
                        <input type="hidden" name="id" value={p.id} />
                        <button type="submit" className="text-xs font-semibold text-purple-600 hover:underline">
                          Avançar status →
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
