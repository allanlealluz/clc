import { getDb } from './firebase';
import { LISTA_PRODUTOS } from './produtos-mock';
import type { Produto } from './types';

const COLECAO = 'produtos';

async function catalogoMesclado(): Promise<Map<string, Produto>> {
  const base = new Map(LISTA_PRODUTOS.map((p) => [p.id, p]));
  const db = getDb();
  if (!db) return base;

  try {
    const snap = await db.collection(COLECAO).get();
    snap.forEach((doc) => {
      const dados = doc.data() as Partial<Produto> & { ativo?: boolean };
      if (dados.ativo === false) {
        base.delete(doc.id);
        return;
      }
      const anterior = base.get(doc.id);
      base.set(doc.id, {
        id: doc.id,
        nome: dados.nome ?? anterior?.nome ?? 'Produto',
        preco: typeof dados.preco === 'number' ? dados.preco : anterior?.preco ?? 0,
        descricao: dados.descricao ?? anterior?.descricao ?? '',
        imagemUrl: dados.imagemUrl ?? anterior?.imagemUrl ?? '',
      });
    });
  } catch (erro) {
    // Banco indisponível não deve derrubar a loja: mantém o catálogo padrão.
    console.error('Falha ao ler produtos do Firestore; usando catálogo padrão.', erro);
  }
  return base;
}

export async function listarProdutos(): Promise<Produto[]> {
  return [...(await catalogoMesclado()).values()];
}

export async function obterProduto(id: string): Promise<Produto | null> {
  return (await catalogoMesclado()).get(id) ?? null;
}

export async function salvarProduto(dados: Omit<Produto, 'id'>): Promise<string | null> {
  const db = getDb();
  if (!db) return null;

  const ref = db.collection(COLECAO).doc();
  await ref.set({ ...dados, ativo: true, criadoEm: new Date().toISOString() });
  return ref.id;
}
