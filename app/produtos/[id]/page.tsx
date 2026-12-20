import Link from 'next/link';
import { obterProduto } from '@/lib/catalogo';
import ProdutoDetalhe from '@/components/ProdutoDetalhe';

export default async function DetalhesProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const produto = await obterProduto(id);

  if (!produto) {
    return (
      <div className="max-w-3xl mx-auto p-6 md:p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Produto não encontrado</h1>
        <p className="text-slate-600">O produto que você procura não existe ou saiu do catálogo.</p>
        <Link
          href="/produtos"
          className="inline-block px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition"
        >
          Ver Catálogo
        </Link>
      </div>
    );
  }

  return <ProdutoDetalhe produto={produto} />;
}
