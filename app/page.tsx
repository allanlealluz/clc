import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="p-8 max-w-4xl mx-auto font-sans text-center">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Bem-vindo à CLC Store</h1>
      <p className="text-slate-600 mb-8">Encontre os melhores produtos em nossa loja.</p>
      <div className="flex justify-center gap-4">
        <Link href="/produtos" className="px-6 py-3 bg-sky-600 text-white font-medium rounded-lg hover:bg-sky-500">
          Ver Catálogo
        </Link>
        <Link href="/admin" className="px-6 py-3 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700">
          Painel Admin
        </Link>
      </div>
    </main>
  );
}