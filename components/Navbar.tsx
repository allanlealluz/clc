'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { itens } = useCart();
  const { usuario, logout } = useAuth();

  const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-slate-900 tracking-tight">
          CLC<span className="text-sky-600">Store</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <Link href="/produtos" className="hover:text-slate-900 transition">
            Produtos
          </Link>
          <Link href="/carrinho" className="hover:text-slate-900 transition flex items-center gap-1.5">
            Carrinho
            {totalItens > 0 && (
              <span className="bg-sky-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItens}
              </span>
            )}
          </Link>

          {usuario ? (
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <Link href="/pedidos" className="text-xs text-slate-700 hover:underline font-semibold">
                Meus Pedidos
              </Link>
              <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md">
                {usuario.nome}
              </span>
              <button
                onClick={logout}
                className="text-xs text-red-600 hover:underline font-medium"
              >
                Sair
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition"
            >
              Entrar / Cadastrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}