'use client';

import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface PixResponse {
  idPagamento: string;
  status: string;
  pixCopiaECola: string;
  qrCodeBase64: string;
}

export default function CheckoutPage() {
  const { valorTotal, limparCarrinho, itens } = useCart();
  const { usuario } = useAuth();
  const router = useRouter();

  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [pix, setPix] = useState<PixResponse | null>(null);
  const [copiado, setCopiado] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (pollRef.current) clearInterval(pollRef.current); }, []);

  if (!usuario) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl shadow-sm border border-gray-200 text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Autenticação Necessária</h2>
        <p className="text-gray-600 text-sm">Você precisa estar logado para realizar o pagamento.</p>
        <Link href="/login" className="block w-full py-3 bg-purple-600 text-white font-bold rounded-xl text-sm hover:bg-purple-700 transition">
          Ir para Login
        </Link>
      </div>
    );
  }

  if (itens.length === 0 && !pix) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl shadow-sm border border-gray-200 text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Carrinho vazio</h2>
        <p className="text-gray-600 text-sm">Adicione produtos ao carrinho antes de finalizar a compra.</p>
        <Link href="/produtos" className="block w-full py-3 bg-purple-600 text-white font-bold rounded-xl text-sm hover:bg-purple-700 transition">
          Ver Produtos
        </Link>
      </div>
    );
  }

  const iniciarPolling = (idPagamento: string) => {
    pollRef.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/pagamento/pix/status?id=${idPagamento}`);
        const data = await res.json();
        if (data.status === 'approved') {
          if (pollRef.current) clearInterval(pollRef.current);
          limparCarrinho();
          router.push('/pedidos?sucesso=true');
        }
      } catch {
        // erro pontual de rede não deve interromper o polling
      }
    }, 4000);
  };

  const handleGerarPix = async () => {
    setProcessando(true);
    setErro(null);
    try {
      const res = await fetch('/api/pagamento/pix', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ valor: valorTotal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Não foi possível gerar o Pix.');
      setPix(data);
      iniciarPolling(data.idPagamento);
    } catch (e: any) {
      setErro(e.message || 'Erro ao gerar pagamento.');
    } finally {
      setProcessando(false);
    }
  };

  const handleCopiar = async () => {
    if (!pix) return;
    await navigator.clipboard.writeText(pix.pixCopiaECola);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Finalizar Compra</h1>

      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase">Cliente</h2>
          <p className="font-bold text-gray-900 mt-1">{usuario.nome} ({usuario.email})</p>
        </div>

        {!pix && (
          <div className="border-t pt-4">
            <h2 className="text-base font-bold text-gray-800 mb-3">Método de Pagamento</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border-2 border-purple-500 bg-purple-50 text-purple-900 font-bold text-sm">
                ⚡ PIX Instantâneo
              </div>
              <button
                disabled
                title="Requer integração com Checkout Bricks do Mercado Pago para tokenizar o cartão com segurança"
                className="p-4 rounded-xl border-2 border-gray-200 text-gray-400 font-bold text-sm cursor-not-allowed"
              >
                💳 Cartão (em breve)
              </button>
            </div>
          </div>
        )}

        {pix && (
          <div className="p-6 bg-gray-50 border border-gray-200 rounded-xl text-center space-y-4">
            <img
              src={`data:image/png;base64,${pix.qrCodeBase64}`}
              alt="QR Code Pix"
              className="w-48 h-48 mx-auto rounded-lg border border-gray-200 bg-white p-2"
            />
            <div className="space-y-2 text-left">
              <p className="text-xs font-semibold text-gray-700">Pix Copia e Cola:</p>
              <div className="flex gap-2">
                <input readOnly value={pix.pixCopiaECola} className="flex-1 p-2 text-xs border border-gray-300 rounded-lg bg-white truncate" />
                <button onClick={handleCopiar} className="px-3 py-2 bg-purple-600 text-white rounded-lg text-xs font-semibold hover:bg-purple-700 transition">
                  {copiado ? 'Copiado!' : 'Copiar'}
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-500">Aguardando confirmação do pagamento...</p>
          </div>
        )}

        {erro && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">{erro}</div>}

        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 space-y-1">
          <p className="font-bold">📍 Endereço para Retirada Presencial:</p>
          <p>{ENDERECO_RETIRADA_FIXO.logradouro} - {ENDERECO_RETIRADA_FIXO.cidade}</p>
        </div>

        {!pix && (
          <button
            onClick={handleGerarPix}
            disabled={processando}
            className="w-full py-3.5 bg-purple-600 text-white font-bold rounded-xl hover:bg-purple-700 transition disabled:opacity-50 text-base"
          >
            {processando ? 'Gerando Pix...' : `Gerar Pix e Pagar R$ ${valorTotal.toFixed(2)}`}
          </button>
        )}
      </div>
    </div>
  );
}