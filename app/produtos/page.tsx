// app/produtos/page.tsx
import ProductCard from '../../components/ProductCard'; // <-- Alterado aqui

export default function ProdutosPage() {
  const produtos = [
    { id: '1', nome: 'Camiseta CLC Classic', preco: 89.90 },
    { id: '2', nome: 'Boné CLC Minimal', preco: 59.90 },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">Catálogo de Produtos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {produtos.map((p) => (
          <ProductCard key={p.id} id={p.id} nome={p.nome} preco={p.preco} />
        ))}
      </div>
    </div>
  );
}