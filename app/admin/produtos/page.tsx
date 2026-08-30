'use client';

import { useState } from 'react';

interface Produto {
  id: string;
  nome: string;
  preco: number;
  estoque: number;
}

export default function AdminProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([
    { id: '1', nome: 'Camiseta CLC Classic', preco: 89.90, estoque: 50 },
    { id: '2', nome: 'Boné CLC Minimal', preco: 59.90, estoque: 34 },
  ]);

  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [estoque, setEstoque] = useState('');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !preco || !estoque) return;

    const novoProduto: Produto = {
      id: Date.now().toString(),
      nome,
      preco: parseFloat(preco),
      estoque: parseInt(estoque, 10),
    };

    setProdutos([...produtos, novoProduto]);
    setNome('');
    setPreco('');
    setEstoque('');
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">Gerenciamento de Produtos</h1>

      {/* Formulário de Cadastro */}
      <form onSubmit={handleAddProduct} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4 max-w-2xl">
        <h2 className="text-lg font-semibold text-slate-700">Adicionar Novo Produto</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Nome do produto"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Preço (R$)"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="number"
            placeholder="Estoque"
            value={estoque}
            onChange={(e) => setEstoque(e.target.value)}
            className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-sky-600 text-white rounded text-sm font-medium hover:bg-sky-500 transition"
        >
          Cadastrar Produto
        </button>
      </form>

      {/* Tabela de Produtos */}
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-sm text-slate-600">
              <th className="p-4 font-semibold">Nome</th>
              <th className="p-4 font-semibold">Preço</th>
              <th className="p-4 font-semibold">Estoque</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 text-sm hover:bg-slate-50">
                <td className="p-4 text-slate-800 font-medium">{p.nome}</td>
                <td className="p-4 text-slate-600">R$ {p.preco.toFixed(2)}</td>
                <td className="p-4 text-slate-600">{p.estoque} un.</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}