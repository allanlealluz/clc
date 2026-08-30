'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function NovoProdutoAdminPage() {
  const [formData, setFormData] = useState({
    nome: '',
    sku: '',
    categoria: 'Vestuário',
    preco: '',
    precoPromocional: '',
    estoque: '1',
    descricaoCurta: '',
    descricaoDetalhada: '',
    imagemUrl: '',
    destaque: false,
    status: 'Ativo',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Dados do produto para salvar no Banco de Dados:', formData);
    alert('Produto cadastrado com sucesso!');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Cadastrar Novo Produto</h1>
          <p className="text-sm text-slate-500">Preencha os detalhes do produto para exibição na loja</p>
        </div>
        <Link href="/admin" className="text-xs text-slate-600 hover:underline">
          ← Voltar ao Painel
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        {/* Dados Básicos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Nome do Produto *</label>
            <input
              type="text"
              required
              placeholder="Ex: Camiseta Over-Sized CLC Streetwear"
              value={formData.nome}
              onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">SKU / Código do Produto</label>
            <input
              type="text"
              placeholder="CLC-TSHIRT-001"
              value={formData.sku}
              onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Categoria *</label>
            <select
              value={formData.categoria}
              onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            >
              <option value="Vestuário">Vestuário</option>
              <option value="Acessórios">Acessórios</option>
              <option value="Calçados">Calçados</option>
              <option value="Edição Limitada">Edição Limitada</option>
            </select>
          </div>
        </div>

        {/* Preços e Estoque */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t pt-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Preço Regular (R$) *</label>
            <input
              type="number"
              step="0.01"
              required
              placeholder="99.90"
              value={formData.preco}
              onChange={(e) => setFormData({ ...formData, preco: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Preço Promocional (R$)</label>
            <input
              type="number"
              step="0.01"
              placeholder="79.90"
              value={formData.precoPromocional}
              onChange={(e) => setFormData({ ...formData, precoPromocional: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Estoque Disponível *</label>
            <input
              type="number"
              required
              placeholder="10"
              value={formData.estoque}
              onChange={(e) => setFormData({ ...formData, estoque: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>
        </div>

        {/* Descrições */}
        <div className="space-y-4 border-t pt-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Descrição Curta (Resumo)</label>
            <input
              type="text"
              placeholder="Breve resumo exibido no card do catálogo"
              value={formData.descricaoCurta}
              onChange={(e) => setFormData({ ...formData, descricaoCurta: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Descrição Detalhada / Especificações Técnicas *
            </label>
            <textarea
              rows={6}
              required
              placeholder="Descreva o material, tabela de medidas, instruções de lavagem, detalhes do produto..."
              value={formData.descricaoDetalhada}
              onChange={(e) => setFormData({ ...formData, descricaoDetalhada: e.target.value })}
              className="w-full p-3 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none leading-relaxed"
            />
          </div>
        </div>

        {/* Imagem e Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">URL da Imagem do Produto *</label>
            <input
              type="url"
              required
              placeholder="https://exemplo.com/imagem.jpg"
              value={formData.imagemUrl}
              onChange={(e) => setFormData({ ...formData, imagemUrl: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Status da Publicação</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full p-2.5 border rounded-lg text-sm border-slate-300 focus:ring-2 focus:ring-sky-500 outline-none"
            >
              <option value="Ativo">Ativo (Visível na loja)</option>
              <option value="Rascunho">Rascunho (Oculto)</option>
              <option value="Esgotado">Esgotado</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition text-sm"
        >
          Salvar e Publicar Produto
        </button>
      </form>
    </div>
  );
}