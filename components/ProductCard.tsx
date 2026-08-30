'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  id: string;
  nome: string;
  preco: number;
  descricao?: string;
  imagemUrl?: string;
}

export default function ProductCard({ id, nome, preco, descricao, imagemUrl }: ProductCardProps) {
  const { adicionarAoCarrinho } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    adicionarAoCarrinho({ id, nome, preco, descricao: descricao || '', imagemUrl: imagemUrl || '' });
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col justify-between group">
      <Link href={`/produtos/${id}`} className="block">
        <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
          {imagemUrl ? (
            <img src={imagemUrl} alt={nome} className="w-full h-full object-cover group-hover:scale-105 transition" />
          ) : (
            <span className="text-gray-400 text-sm font-medium">Foto do Produto</span>
          )}
        </div>
        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-purple-600 transition">{nome}</h3>
        <p className="text-purple-700 font-extrabold mt-1">R$ {preco.toFixed(2)}</p>
      </Link>

      <div className="mt-4 flex gap-2">
        <Link
          href={`/produtos/${id}`}
          className="flex-1 text-center py-2 px-3 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Ver Detalhes
        </Link>
        <button
          onClick={handleQuickAdd}
          className="py-2 px-3 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700 transition"
        >
          + Carrinho
        </button>
      </div>
    </div>
  );
}