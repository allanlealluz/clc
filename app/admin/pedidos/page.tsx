'use client';

import { useState } from 'react';

interface PedidoAdmin {
  id: string;
  cliente: string;
  data: string;
  total: number;
  metodo: string;
  status: 'Aguardando Pagamento' | 'Pronto para Retirada' | 'Finalizado';
}

const STATUS_STYLES: Record<PedidoAdmin['status'], string> = {
  'Aguardando Pagamento': 'bg-amber-100 text-amber-800',
  'Pronto para Retirada': 'bg-purple-100 text-purple-800',
  'Finalizado': 'bg-gray-100 text-gray-700',
};

export default function AdminPedidosPage() {
  const [pedidos, setPedidos] = useState<PedidoAdmin[]>([
    { id: '#CLC-9821', cliente: 'Maria Souza', data: '30/08/2026', total: 149.8, metodo: 'PIX', status: 'Pronto para Retirada' },
    { id: '#CLC-9820', cliente: 'João Lima', data: '29/08/2026', total: 89.9, metodo: 'PIX', status: 'Aguardando Pagamento' },
  ]);

  const avancarStatus = (id: string) => {
    setPedidos((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      if (p.status === 'Aguardando Pagamento') return { ...p, status: 'Pronto para Retirada' };
      if (p.status === 'Pronto para Retirada') return { ...p, status: 'Finalizado' };
      return p;
    }));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Pedidos</h1>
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
                <td className="p-4 font-medium text-gray-900">{p.id}</td>
                <td className="p-4 text-gray-600">{p.cliente}</td>
                <td className="p-4 text-gray-600">{p.data}</td>
                <td className="p-4 text-gray-600">R$ {p.total.toFixed(2)}</td>
                <td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[p.status]}`}>{p.status}</span></td>
                <td className="p-4">
                  {p.status !== 'Finalizado' && (
                    <button onClick={() => avancarStatus(p.id)} className="text-xs font-semibold text-purple-600 hover:underline">
                      Avançar status →
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-500">
        Nota: esta tela ainda usa dados de exemplo em memória. Quando os pedidos forem persistidos em banco,
        troque por uma busca real.
      </p>
    </div>
  );
}