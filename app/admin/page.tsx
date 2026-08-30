interface Metric {
  id: string;
  title: string;
  value: string;
}

export default function AdminDashboard() {
  const metrics: Metric[] = [
    { id: 'vendas', title: 'Vendas Hoje', value: 'R$ 1.450,00' },
    { id: 'pedidos', title: 'Pedidos Pendentes', value: '12' },
    { id: 'estoque', title: 'Produtos em Estoque', value: '84' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Painel de Controle</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {metrics.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <span className="text-sm text-slate-500 font-medium">{item.title}</span>
            <p className="text-2xl font-bold text-slate-900 mt-2">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}