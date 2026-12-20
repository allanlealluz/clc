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
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/produtos/${id}`} className="block aspect-square overflow-hidden bg-slate-100">
        {imagemUrl ? (
          <img
            src={imagemUrl}
            alt={nome}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="flex h-full items-center justify-center text-sm font-medium text-slate-400">
            Sem imagem
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <Link href={`/produtos/${id}`} className="line-clamp-1 font-semibold text-slate-900 hover:text-violet-700">
            {nome}
          </Link>
          <p className="mt-0.5 line-clamp-2 min-h-8 text-xs text-slate-500">
            {descricao || 'Retirada presencial na loja.'}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-lg font-extrabold text-slate-900">R$ {preco.toFixed(2)}</span>
          <button
            onClick={handleQuickAdd}
            aria-label={`Adicionar ${nome} ao carrinho`}
            className="rounded-full bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-violet-700 active:scale-95"
          >
            + Carrinho
          </button>
        </div>
      </div>
    </div>
  );
}
