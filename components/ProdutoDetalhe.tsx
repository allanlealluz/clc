'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import type { Produto } from '@/lib/types';

export default function ProdutoDetalhe({ produto }: { produto: Produto }) {
  const { adicionarAoCarrinho } = useCart();
  const [qtd, setQtd] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  const handleAdd = () => {
    adicionarAoCarrinho(produto, qtd);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 md:p-8">
      <Link href="/produtos" className="mb-6 block text-sm text-slate-500 transition hover:text-slate-900">
        ← Voltar para todos os produtos
      </Link>

      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div className="aspect-square overflow-hidden rounded-xl bg-slate-100">
          <img src={produto.imagemUrl} alt={produto.nome} className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{produto.nome}</h1>
            <p className="mt-2 text-3xl font-extrabold text-violet-700">R$ {produto.preco.toFixed(2)}</p>
            <p className="mt-4 leading-relaxed text-slate-600">{produto.descricao}</p>

            <div className="mt-6 space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <h4 className="mb-1 font-bold text-slate-900">📍 Retirada presencial no balcão</h4>
              <p>
                {ENDERECO_RETIRADA_FIXO.logradouro} – {ENDERECO_RETIRADA_FIXO.bairro}
              </p>
              <p>
                {ENDERECO_RETIRADA_FIXO.cidade} | CEP: {ENDERECO_RETIRADA_FIXO.cep}
              </p>
              <p className="mt-2 text-xs font-semibold text-violet-700">🕒 {ENDERECO_RETIRADA_FIXO.horarioAtendimento}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-700">Quantidade:</span>
              <div className="flex items-center rounded-full border border-slate-300">
                <button
                  onClick={() => setQtd((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="px-3 py-1.5 text-slate-600 hover:text-violet-700"
                >
                  −
                </button>
                <span className="min-w-8 text-center text-sm font-bold text-slate-900">{qtd}</span>
                <button
                  onClick={() => setQtd((q) => Math.min(99, q + 1))}
                  aria-label="Aumentar quantidade"
                  className="px-3 py-1.5 text-slate-600 hover:text-violet-700"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 rounded-full px-6 py-3 font-bold text-white transition ${
                  adicionado ? 'bg-emerald-600' : 'bg-violet-600 hover:bg-violet-700'
                }`}
              >
                {adicionado ? '✓ Adicionado!' : 'Adicionar ao carrinho'}
              </button>
              <Link
                href="/carrinho"
                className="rounded-full border border-slate-300 px-5 py-3 text-center font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Ver carrinho
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
