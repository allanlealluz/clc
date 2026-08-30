import ProductCard from '@/components/ProductCard';
import { LISTA_PRODUTOS } from '@/lib/produtos-mock';

export default function ProdutosPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-6 text-gray-900">Catálogo de Produtos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {LISTA_PRODUTOS.map((p) => (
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
    </div>
  );
}