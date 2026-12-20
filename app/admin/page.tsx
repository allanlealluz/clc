import Link from 'next/link';
import { listarProdutos } from '@/lib/catalogo';
import { listarTodosPedidos } from '@/lib/pedidos';

export const dynamic = 'force-dynamic';

const formatarBRL = (valor: number) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default async function AdminDashboard() {
  const [pedidos, produtos] = await Promise.all([listarTodosPedidos(500), listarProdutos()]);

  const lista = pedidos ?? [];
  const hoje = new Date().toISOString().slice(0, 10);
  const pagos = lista.filter((p) => ['pago', 'pronto', 'finalizado'].includes(p.status));
  const vendasHoje = pagos
    .filter((p) => p.criadoEm.slice(0, 10) === hoje)
    .reduce((acc, p) => acc + p.valorTotal, 0);
  const pendentes = lista.filter((p) => p.status === 'pendente').length;
  const prontos = lista.filter((p) => p.status === 'pronto').length;

  const metrics = [
    { id: 'vendas', title: 'Vendas hoje', value: formatarBRL(vendasHoje), href: '/admin/pedidos' },
    { id: 'pendentes', title: 'Aguardando pagamento', value: String(pendentes), href: '/admin/pedidos' },
    { id: 'retirada', title: 'Prontos para retirada', value: String(prontos), href: '/admin/pedidos' },
    { id: 'produtos', title: 'Produtos no catálogo', value: String(produtos.length), href: '/admin/produtos' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Painel de Controle</h1>
          <p className="mt-1 text-sm text-slate-500">Resumo da loja em tempo real.</p>
        </div>
        <Link
          href="/admin/produtos"
          className="rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-700"
        >
          + Novo produto
        </Link>
      </div>

      {pedidos === null && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Banco de dados indisponível: os números abaixo podem estar incompletos.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500">{item.title}</span>
            <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
