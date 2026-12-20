import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  if (!session.user.isAdmin) redirect('/');

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <aside className="flex w-60 flex-col justify-between border-r border-slate-800 bg-slate-950 p-5 text-white">
        <div>
          <h2 className="text-lg font-black tracking-tight">
            CLC<span className="text-violet-400">Admin</span>
          </h2>
          <nav className="mt-8">
            <ul className="space-y-1 text-sm">
              <li><Link href="/admin" className="block rounded-lg px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white">Visão Geral</Link></li>
              <li><Link href="/admin/produtos" className="block rounded-lg px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white">Produtos</Link></li>
              <li><Link href="/admin/pedidos" className="block rounded-lg px-3 py-2 text-slate-300 transition hover:bg-slate-800 hover:text-white">Pedidos</Link></li>
            </ul>
          </nav>
        </div>
        <div className="space-y-3 text-xs text-slate-500">
          <p className="truncate" title={session.user.email ?? ''}>{session.user.email}</p>
          <Link href="/" className="block transition hover:text-white">← Voltar para a loja</Link>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto p-6 md:p-8">{children}</main>
    </div>
  );
}
