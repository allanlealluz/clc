import ProductCard from '@/components/ProductCard';
import { listarProdutos } from '@/lib/catalogo';

// O catálogo pode mudar no Firestore a qualquer momento.
export const dynamic = 'force-dynamic';

export default async function ProdutosPage() {
  const produtos = await listarProdutos();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Catálogo de Produtos</h1>
        <p className="mt-1 text-sm text-slate-500">
          Retirada presencial · {produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}
        </p>
      </div>

      {produtos.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-600">
          Nenhum produto disponível no momento.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {produtos.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              nome={p.nome}
              preco={p.preco}
              descricao={p.descricao}
              imagemUrl={p.imagemUrl}
            />
          ))}
        </div>
      )}
    </div>
  );
}
