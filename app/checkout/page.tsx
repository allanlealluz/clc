'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import Link from 'next/link';

function Etapas({ atual }: { atual: 1 | 2 }) {
  const etapas = ['Carrinho', 'Pagamento', 'Confirmação'];
  return (
    <ol className="flex items-center gap-2 text-xs font-semibold">
      {etapas.map((etapa, i) => {
        const numero = i + 1;
        const ativa = numero === atual;
        const concluida = numero < atual;
        return (
          <li key={etapa} className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full ${
                ativa
                  ? 'bg-violet-600 text-white'
                  : concluida
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-400'
              }`}
            >
              {concluida ? '✓' : numero}
            </span>
            <span className={ativa ? 'text-slate-900' : 'text-slate-400'}>{etapa}</span>
            {i < etapas.length - 1 && <span className="mx-1 h-px w-6 bg-slate-200" />}
          </li>
        );
      })}
    </ol>
  );
}

export default function CheckoutPage() {
  const { valorTotal, itens } = useCart();
  const { usuario } = useAuth();

  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  if (!usuario) {
    return (
      <div className="mx-auto my-16 max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-50 text-2xl">🔐</div>
        <h2 className="text-xl font-bold text-slate-900">Entre para continuar</h2>
        <p className="text-sm text-slate-600">Você precisa estar logado para realizar o pagamento.</p>
        <Link
          href="/login"
          className="block w-full rounded-full bg-violet-600 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
        >
          Ir para login
        </Link>
      </div>
    );
  }

  if (itens.length === 0) {
    return (
      <div className="mx-auto my-16 max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-50 text-2xl">🛒</div>
        <h2 className="text-xl font-bold text-slate-900">Carrinho vazio</h2>
        <p className="text-sm text-slate-600">Adicione produtos ao carrinho antes de finalizar a compra.</p>
        <Link
          href="/produtos"
          className="block w-full rounded-full bg-violet-600 py-3 text-sm font-bold text-white transition hover:bg-violet-700"
        >
          Ver produtos
        </Link>
      </div>
    );
  }

  const handlePagar = async () => {
    setProcessando(true);
    setErro(null);
    try {
      const res = await fetch('/api/pagamento/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itens: itens.map((i) => ({ id: i.produto.id, quantidade: i.quantidade })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || 'Não foi possível iniciar o pagamento.');

      // Redireciona para o checkout seguro hospedado pela Stripe.
      window.location.href = data.url;
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao iniciar o pagamento.');
      setProcessando(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 md:p-8">
      <div className="space-y-4">
        <Etapas atual={2} />
        <h1 className="text-2xl font-bold text-slate-900">Finalizar Compra</h1>
      </div>

      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Cliente</h2>
            <p className="mt-1 font-bold text-slate-900">{usuario.nome}</p>
            <p className="text-xs text-slate-500">{usuario.email}</p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
            {usuario.nome?.[0]?.toUpperCase() ?? '?'}
          </span>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-bold text-slate-800">Resumo do pedido</h2>
          <ul className="divide-y divide-slate-100 text-sm text-slate-700">
            {itens.map(({ produto, quantidade }) => (
              <li key={produto.id} className="flex justify-between py-2">
                <span>
                  {quantidade}x {produto.nome}
                </span>
                <span>R$ {(produto.preco * quantidade).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between border-t border-slate-200 pt-3 font-bold text-slate-900">
            <span>Total</span>
            <span className="text-violet-700">R$ {valorTotal.toFixed(2)}</span>
          </div>
        </div>

        {erro && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">{erro}</div>
        )}

        <div className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          <p className="font-bold">📍 Endereço para retirada presencial:</p>
          <p>
            {ENDERECO_RETIRADA_FIXO.logradouro} – {ENDERECO_RETIRADA_FIXO.cidade}
          </p>
          <p className="text-amber-800">{ENDERECO_RETIRADA_FIXO.horarioAtendimento}</p>
        </div>

        <button
          onClick={handlePagar}
          disabled={processando}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 py-3.5 text-base font-bold text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          {processando ? 'Redirecionando...' : `Pagar R$ ${valorTotal.toFixed(2)}`}
        </button>
        <p className="text-center text-[11px] text-slate-500">
          Pagamento processado com segurança pela Stripe (Pix ou cartão, conforme disponível).
        </p>
      </div>
    </div>
  );
}
