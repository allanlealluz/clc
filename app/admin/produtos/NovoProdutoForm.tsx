'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { criarProduto } from './actions';

export default function NovoProdutoForm() {
  const router = useRouter();
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState<{ ok: boolean; texto: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSalvando(true);
    setMensagem(null);

    const resultado = await criarProduto({
      nome,
      preco: Number(preco),
      descricao,
      imagemUrl,
    });

    setSalvando(false);
    if (resultado.ok) {
      setMensagem({ ok: true, texto: 'Produto cadastrado com sucesso!' });
      setNome('');
      setPreco('');
      setDescricao('');
      setImagemUrl('');
      router.refresh();
    } else {
      setMensagem({ ok: false, texto: resultado.erro ?? 'Erro ao cadastrar o produto.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4 max-w-2xl">
      <h2 className="text-lg font-semibold text-slate-700">Adicionar Novo Produto</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          required
          placeholder="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <input
          type="number"
          step="0.01"
          min="0.01"
          required
          placeholder="Preço (R$)"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <input
          type="text"
          placeholder="Descrição breve"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        <input
          type="url"
          placeholder="URL da imagem (https://...)"
          value={imagemUrl}
          onChange={(e) => setImagemUrl(e.target.value)}
          className="p-2 border rounded border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      {mensagem && (
        <p className={`text-sm ${mensagem.ok ? 'text-emerald-700' : 'text-red-700'}`}>{mensagem.texto}</p>
      )}

      <button
        type="submit"
        disabled={salvando}
        className="px-4 py-2 bg-sky-600 text-white rounded text-sm font-medium hover:bg-sky-500 transition disabled:opacity-50"
      >
        {salvando ? 'Salvando...' : 'Cadastrar Produto'}
      </button>
    </form>
  );
}
