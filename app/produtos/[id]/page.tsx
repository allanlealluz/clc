'use client';

import { useParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import { Produto } from '@/lib/types';
import { useState } from 'react';
import Link from 'next/link';

const PRODUTOS_MOCK: Record<string, Produto> = {
  '1': {
    id: '1',
    nome: 'Camiseta CLC Classic',
    preco: 89.9,
    descricao: 'Camiseta 100% algodão penteado com modelagem oversized e acabamento de altíssima qualidade.',
    imagemUrl: 'https://placehold.co/600x600/1e293b/ffffff?text=Camiseta+CLC',
  },
  '2': {
    id: '2',
    nome: 'Boné CLC Minimal',
    preco: 59.9,
    descricao: 'Boné aba curva em sarja resistente com fecho ajustável e bordado frontal discreto.',
    imagemUrl: 'https://placehold.co/600x600/1e293b/ffffff?text=Bone+CLC',
  },
};

export default function DetalhesProdutoPage() {
  const params = useParams();
  const id = params?.id as string;
  const { adicionarAoCarrinho } = useCart();

  const [qtd, setQtd] = useState(1);
  const [adicionado, setAdicionado] = useState(false);

  const produto = PRODUTOS_MOCK[id] || {
    id: id || '1',
    nome: `Produto #${id}`,
    preco: 99.9,
    descricao: 'Descrição detalhada do produto.',
    imagemUrl: 'https://placehold.co/600x600/1e293b/ffffff?text=Produto',
  };

  const handleAdd = () => {
    adicionarAoCarrinho(produto, qtd);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8">
      <Link href="/produtos" className="text-sm text-slate-500 hover:text-slate-800 transition block mb-6">
        ← Voltar para todos os produtos
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="aspect-square bg-slate-100 rounded-xl overflow-hidden">
          <img src={produto.imagemUrl} alt={produto.nome} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">{produto.nome}</h1>
            <p className="text-3xl font-extrabold text-sky-600 mt-2">R$ {produto.preco.toFixed(2)}</p>
            <p className="text-slate-600 mt-4 leading-relaxed">{produto.descricao}</p>

            {/* Endereço Fixo de Retirada */}
            <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700">
              <h4 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                📍 Retirada Presencial no Balcão
              </h4>
              <p>{ENDERECO_RETIRADA_FIXO.logradouro} - {ENDERECO_RETIRADA_FIXO.bairro}</p>
              <p>{ENDERECO_RETIRADA_FIXO.cidade} | CEP: {ENDERECO_RETIRADA_FIXO.cep}</p>
              <p className="text-xs text-sky-700 font-semibold mt-2">
                🕒 {ENDERECO_RETIRADA_FIXO.horarioAtendimento}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-semibold text-slate-700">Quantidade:</label>
              <input
                type="number"
                min="1"
                value={qtd}
                onChange={(e) => setQtd(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 p-2 border border-slate-300 rounded-lg text-center font-bold text-slate-800"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-white transition ${
                  adicionado ? 'bg-emerald-600' : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                {adicionado ? '✓ Adicionado!' : 'Adicionar ao Carrinho'}
              </button>
              <Link
                href="/carrinho"
                className="py-3 px-5 border border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition text-center"
              >
                Ver Carrinho
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}