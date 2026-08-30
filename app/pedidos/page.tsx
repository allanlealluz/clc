import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';

interface PedidoUsuario {
  id: string;
  data: string;
  total: number;
  metodo: string;
  status: 'Aguardando Pagamento' | 'Pronto para Retirada' | 'Finalizado';
}

const STATUS_STYLES: Record<PedidoUsuario['status'], string> = {
  'Aguardando Pagamento': 'bg-amber-100 text-amber-800',
  'Pronto para Retirada': 'bg-purple-100 text-purple-800',
  'Finalizado': 'bg-gray-100 text-gray-700',
};

export default function MeusPedidosPage() {
  const pedidos: PedidoUsuario[] = [
    { id: '#CLC-9821', data: '30/08/2026', total: 149.8, metodo: 'PIX', status: 'Pronto para Retirada' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Meus Pedidos</h1>
      <div className="space-y-4">
        {pedidos.map((ped) => (
          <div key={ped.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
            <div className="flex justify-between items-start border-b pb-3">
              <div>
                <h3 className="font-bold text-gray-900">{ped.id}</h3>
                <p className="text-xs text-gray-500">Realizado em {ped.data}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[ped.status]}`}>{ped.status}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-700">
              <span>Forma de Pagamento: <strong>{ped.metodo}</strong></span>
              <span className="font-bold text-gray-900">R$ {ped.total.toFixed(2)}</span>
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