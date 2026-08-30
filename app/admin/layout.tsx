import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold text-sky-400">CLC Admin</h2>
          <nav className="mt-8">
            <ul className="space-y-4">
              <li>
                <Link href="/admin" className="block text-slate-300 hover:text-white transition">
                  Visão Geral
                </Link>
              </li>
              <li>
                <Link href="/admin/produtos" className="block text-slate-300 hover:text-white transition">
                  Produtos
                </Link>
              </li>
              <li>
                <Link href="/admin/pedidos" className="block text-slate-300 hover:text-white transition">
                  Pedidos
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div>
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition">
            ← Voltar para a Loja
          </Link>
        </div>
      </aside>

      {/* Área de Conteúdo */}
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}