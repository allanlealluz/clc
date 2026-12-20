import { listarProdutos } from '@/lib/catalogo';
import NovoProdutoForm from './NovoProdutoForm';

export default async function AdminProdutosPage() {
  const produtos = await listarProdutos();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">Gerenciamento de Produtos</h1>

      <NovoProdutoForm />

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-sm text-slate-600">
              <th className="p-4 font-semibold">Nome</th>
              <th className="p-4 font-semibold">Descrição</th>
              <th className="p-4 font-semibold">Preço</th>
            </tr>
          </thead>
          <tbody>
            {produtos.length === 0 && (
              <tr>
                <td colSpan={3} className="p-4 text-sm text-slate-500">Nenhum produto cadastrado.</td>
              </tr>
            )}
            {produtos.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 text-sm hover:bg-slate-50">
                <td className="p-4 text-slate-800 font-medium">{p.nome}</td>
                <td className="p-4 text-slate-600">{p.descricao}</td>
                <td className="p-4 text-slate-600">R$ {p.preco.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
