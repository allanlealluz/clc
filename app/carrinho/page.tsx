'use client';

import { useCart } from '@/context/CartContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import Link from 'next/link';

export default function CarrinhoPage() {
  const { itens, removerDoCarrinho, alterarQuantidade, limparCarrinho, valorTotal } = useCart();

  if (itens.length === 0) {
    return (
      <div className="mx-auto max-w-md px-6 py-20 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-violet-50 text-4xl">🛒</div>
        <h1 className="text-2xl font-bold text-slate-900">Seu carrinho está vazio</h1>
        <p className="mt-2 text-slate-600">Navegue pelos produtos e adicione os itens desejados.</p>
        <Link
          href="/produtos"
          className="mt-6 inline-block rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
        >
          Ver produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 md:p-8">
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Seu Carrinho</h1>
        <button onClick={limparCarrinho} className="text-xs font-medium text-slate-500 hover:text-rose-600 hover:underline">
          Esvaziar carrinho
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {itens.map(({ produto, quantidade }) => (
            <div
              key={produto.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <img src={produto.imagemUrl} alt={produto.nome} className="h-16 w-16 rounded-xl object-cover" />
                <div>
                  <h3 className="font-semibold text-slate-900">{produto.nome}</h3>
                  <p className="text-sm text-slate-500">R$ {produto.preco.toFixed(2)} / un.</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="flex items-center rounded-full border border-slate-300">
                  <button
                    onClick={() => alterarQuantidade(produto.id, -1)}
                    aria-label="Diminuir quantidade"
                    className="px-3 py-1.5 text-slate-600 hover:text-violet-700"
                  >
                    −
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-slate-900">{quantidade}</span>
                  <button
                    onClick={() => alterarQuantidade(produto.id, 1)}
                    aria-label="Aumentar quantidade"
                    className="px-3 py-1.5 text-slate-600 hover:text-violet-700"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">R$ {(produto.preco * quantidade).toFixed(2)}</p>
                  <button
                    onClick={() => removerDoCarrinho(produto.id)}
                    className="text-xs text-rose-600 hover:underline"
                  >
                    Remover
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">Resumo do Pedido</h2>

          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>R$ {valorTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-medium text-emerald-600">
              <span>Frete (retirada):</span>
              <span>Grátis</span>
            </div>
          </div>

          <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
            <p className="font-semibold text-slate-900">📍 Ponto de retirada:</p>
            <p>{ENDERECO_RETIRADA_FIXO.logradouro}</p>
            <p>{ENDERECO_RETIRADA_FIXO.cidade}</p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-lg font-bold text-slate-900">
            <span>Total:</span>
            <span className="text-violet-700">R$ {valorTotal.toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="block w-full rounded-full bg-violet-600 py-3 text-center text-sm font-bold text-white transition hover:bg-violet-700"
          >
            Ir para o pagamento
          </Link>
          <Link href="/produtos" className="block text-center text-xs font-medium text-slate-500 hover:underline">
            Continuar comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
