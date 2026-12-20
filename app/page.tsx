import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { listarProdutos } from '@/lib/catalogo';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const produtos = (await listarProdutos()).slice(0, 3);
  const temBanner = fs.existsSync(path.join(process.cwd(), 'public', 'banner.png'));

  return (
    <div>
      {temBanner && (
        <div className="mx-auto max-w-6xl px-6 pt-8 sm:pt-10">
          <img
            src="/banner.png"
            alt="CLC Utilidades e Acessórios"
            className="w-full rounded-3xl border border-rose-100 shadow-sm"
          />
        </div>
      )}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
          Retirada presencial · Pix ou cartão
        </span>
        <h1 className="mt-6 max-w-2xl text-4xl font-black tracking-tight text-slate-900 sm:text-6xl">
          Bem-vindo à CLC Store
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-600">
          Encontre os melhores produtos da nossa loja e retire no balcão, sem frete e sem espera.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/produtos"
            className="rounded-full bg-rose-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-rose-700"
          >
            Ver catálogo
          </Link>
          <Link
            href="/pedidos"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-slate-400"
          >
            Meus pedidos
          </Link>
        </div>

        <div className="mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { titulo: 'Retirada rápida', texto: 'No balcão da nossa loja, sem frete.' },
            { titulo: 'Pagamento seguro', texto: 'Pix ou cartão processado pela Stripe.' },
            { titulo: 'Pedido acompanhado', texto: 'Acompanhe o status em Meus Pedidos.' },
          ].map((item) => (
            <div key={item.titulo} className="rounded-2xl border border-slate-200 bg-white/70 p-4">
              <p className="text-sm font-bold text-slate-900">{item.titulo}</p>
              <p className="mt-1 text-xs text-slate-500">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {produtos.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-xl font-bold text-slate-900">Destaques</h2>
            <Link href="/produtos" className="text-sm font-semibold text-rose-600 hover:underline">
              Ver tudo →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {produtos.map((p) => (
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
        </section>
      )}
    </div>
  );
}
