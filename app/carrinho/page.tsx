'use client';

import { useCart } from '@/context/CartContext';
import { ENDERECO_RETIRADA_FIXO } from '@/lib/constants';
import Link from 'next/link';

export default function CarrinhoPage() {
  const { itens, removerDoCarrinho, valorTotal } = useCart();

  if (itens.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">Seu carrinho está vazio</h1>
        <p className="text-slate-600">Navegue pelos produtos e adicione os itens desejados.</p>
        <Link
          href="/produtos"
          className="inline-block px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg hover:bg-sky-500 transition"
        >
          Ver Produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Seu Carrinho</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de Itens */}
        <div className="lg:col-span-2 space-y-4">
          {itens.map(({ produto, quantidade }) => (
            <div
              key={produto.id}
              className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-4">
                <img src={produto.imagemUrl} alt={produto.nome} className="w-16 h-16 rounded object-cover" />
                <div>
                  <h3 className="font-semibold text-slate-800">{produto.nome}</h3>
                  <p className="text-sm text-slate-500">
                    Qtd: {quantidade} x R$ {produto.preco.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="text-right space-y-1">
                <p className="font-bold text-slate-900">
                  R$ {(produto.preco * quantidade).toFixed(2)}
                </p>
                <button
                  onClick={() => removerDoCarrinho(produto.id)}
                  className="text-xs text-red-600 hover:underline"
                >
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Resumo e Endereço de Retirada */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm space-y-6 h-fit">
          <h2 className="text-lg font-bold text-slate-800 border-b pb-3">Resumo do Pedido</h2>

          <div className="space-y-2 text-sm text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>R$ {valorTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-emerald-600 font-medium">
              <span>Frete (Retirada):</span>
              <span>Grátis</span>
            </div>
          </div>

          {/* Informações Finais de Retirada */}
          <div className="bg-slate-50 p-3 rounded text-xs text-slate-700 space-y-1 border border-slate-200">
            <p className="font-semibold text-slate-900">📍 Ponto de Retirada:</p>
            <p>{ENDERECO_RETIRADA_FIXO.logradouro}</p>
            <p>{ENDERECO_RETIRADA_FIXO.cidade}</p>
          </div>

          <div className="border-t pt-4 flex justify-between items-center font-bold text-lg text-slate-900">
            <span>Total:</span>
            <span className="text-sky-600">R$ {valorTotal.toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="block text-center w-full py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition"
          >
            Ir para o Pagamento
          </Link>
        </div>
      </div>
    </div>
  );
}