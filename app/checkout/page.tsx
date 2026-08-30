'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutPage() {
  const { valorTotal, limparCarrinho } = useCart();
  const { usuario } = useAuth();
  const router = useRouter();

  const [metodo, setMetodo] = useState<'PIX' | 'CARTAO'>('PIX');
  const [processando, setProcessando] = useState(false);

  // Redireciona para login se não estiver autenticado
  if (!usuario) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl shadow-sm border border-slate-200 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Autenticação Necessária</h2>
        <p className="text-slate-600 text-sm">Você precisa estar logado para realizar o pagamento.</p>
        <Link
          href="/login"
          className="block w-full py-3 bg-sky-600 text-white font-bold rounded-xl text-sm hover:bg-sky-500 transition"
        >
          Ir para Login
        </Link>
      </div>
    );
  }

  const handlePagar = () => {
    setProcessando(true);

    setTimeout(() => {
      setProcessando(false);
      limparCarrinho();
      router.push('/pedidos?sucesso=true');
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Finalizar Compra</h1>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-500 uppercase">Cliente</h2>
          <p className="font-bold text-slate-900 mt-1">{usuario.nome} ({usuario.email})</p>
        </div>

        <div className="border-t pt-4">
          <h2 className="text-base font-bold text-slate-800 mb-3">Selecione o Método de Pagamento</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setMetodo('PIX')}
              className={`p-4 rounded-xl border-2 font-bold text-sm transition ${
                metodo === 'PIX'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              ⚡ PIX Instantâneo
            </button>
            <button
              onClick={() => setMetodo('CARTAO')}
              className={`p-4 rounded-xl border-2 font-bold text-sm transition ${
                metodo === 'CARTAO'
                  ? 'border-sky-500 bg-sky-50 text-sky-900'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              💳 Cartão de Crédito
            </button>
          </div>
        </div>

        {metodo === 'PIX' ? (
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-3">
            <p className="text-xs text-slate-600">Ao clicar no botão abaixo, o QR Code Pix será gerado pela API.</p>
            <div className="w-32 h-32 mx-auto bg-slate-200 border border-slate-300 flex items-center justify-center rounded-lg text-xs font-bold text-slate-500">
              [ QR CODE PIX ]
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Número do Cartão"
              className="w-full p-2.5 border rounded-lg border-slate-300 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input type="text" placeholder="MM/AA" className="p-2.5 border rounded-lg border-slate-300 text-sm" />
              <input type="text" placeholder="CVC" className="p-2.5 border rounded-lg border-slate-300 text-sm" />
            </div>
          </div>
        )}

        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1">
          <p className="font-bold">📍 Endereço para Retirada Presencial:</p>
          <p>{ENDERECO_RETIRADA_FIXO.logradouro} - {ENDERECO_RETIRADA_FIXO.cidade}</p>
        </div>

        <button
          onClick={handlePagar}
          disabled={processando}
          className="w-full py-3.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-500 transition disabled:opacity-50 text-base"
        >
          {processando ? 'Processando Pagamento...' : `Confirmar e Pagar R$ ${valorTotal.toFixed(2)}`}
        </button>
      </div>
    </div>
  );
}