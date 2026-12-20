'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { salvarProduto } from '@/lib/catalogo';

export interface NovoProdutoDados {
  nome: string;
  preco: number;
  descricao: string;
  imagemUrl: string;
}

export async function criarProduto(dados: NovoProdutoDados): Promise<{ ok: boolean; erro?: string }> {
  const session = await auth();
  if (!session?.user?.isAdmin) return { ok: false, erro: 'Não autorizado.' };

  const nome = dados.nome?.trim();
  const preco = Number(dados.preco);
  const descricao = dados.descricao?.trim() ?? '';
  const imagemUrl = dados.imagemUrl?.trim() ?? '';

  if (!nome || !Number.isFinite(preco) || preco <= 0) {
    return { ok: false, erro: 'Informe um nome e um preço válido.' };
  }
  if (imagemUrl && !/^https?:\/\//i.test(imagemUrl)) {
    return { ok: false, erro: 'A URL da imagem deve começar com http(s).' };
  }

  const id = await salvarProduto({
    nome,
    preco: Math.round(preco * 100) / 100,
    descricao,
    imagemUrl,
  });
  if (!id) return { ok: false, erro: 'Banco de dados não configurado.' };

  revalidatePath('/produtos');
  revalidatePath('/admin/produtos');
  return { ok: true };
}
