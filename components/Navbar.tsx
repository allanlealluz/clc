'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const LINKS = [
  { href: '/produtos', label: 'Produtos' },
  { href: '/pedidos', label: 'Pedidos' },
];

export default function Navbar() {
  const { itens } = useCart();
  const { usuario, logout } = useAuth();
  const pathname = usePathname();

  const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0);
  const iniciais = usuario?.nome
    ? usuario.nome
        .split(' ')
        .filter(Boolean)
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

  const linkClasse = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-medium transition ${
      pathname === href || pathname.startsWith(`${href}/`)
        ? 'bg-violet-50 text-violet-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="text-lg font-black tracking-tight text-slate-900">
          CLC<span className="text-violet-600">Store</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {LINKS.filter((l) => l.href !== '/pedidos' || usuario).map((link) => (
            <Link key={link.href} href={link.href} className={linkClasse(link.href)}>
              <span className="hidden sm:inline">{link.label}</span>
              <span className="sm:hidden">{link.label === 'Produtos' ? 'Loja' : 'Pedidos'}</span>
            </Link>
          ))}

          <Link href="/carrinho" className={`${linkClasse('/carrinho')} relative flex items-center gap-1.5`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="hidden sm:inline">Carrinho</span>
            {totalItens > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                {totalItens}
              </span>
            )}
          </Link>

          {usuario ? (
            <div className="ml-1 flex items-center gap-2 border-l border-slate-200 pl-2 sm:pl-3">
              <span
                title={usuario.nome}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700"
              >
                {iniciais}
              </span>
              <button
                onClick={logout}
                className="rounded-full px-2 py-2 text-xs font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
              >
                Sair
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="ml-1 rounded-full bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-700"
            >
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
