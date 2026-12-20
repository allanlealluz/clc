import { getDb } from './firebase';

export type StatusPedido = 'pendente' | 'pago' | 'pronto' | 'finalizado' | 'cancelado';

export interface ItemPedido {
  produtoId: string;
  nome: string;
  precoUnitario: number;
  quantidade: number;
}

export interface Pedido {
  id: string;
  usuarioId: string;
  usuarioEmail: string;
  itens: ItemPedido[];
  valorTotal: number;
  status: StatusPedido;
  pagamentoId?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface NovoPedido {
  usuarioId: string;
  usuarioEmail: string;
  itens: ItemPedido[];
  valorTotal: number;
}

const COLECAO = 'pedidos';

function paraPedido(id: string, dados: Record<string, unknown>): Pedido {
  return { ...(dados as Omit<Pedido, 'id'>), id };
}

// Falhas do Firestore são registradas e tratadas como "sem dados" (falha fechada):
// pedidos nunca são inferidos nem inventados quando o banco está indisponível.
function logErro(operacao: string, erro: unknown) {
  console.error(`Falha no Firestore (${operacao}).`, erro);
}

export async function criarPedido(novo: NovoPedido): Promise<string | null> {
  const db = getDb();
  if (!db) return null;

  try {
    const agora = new Date().toISOString();
    const ref = db.collection(COLECAO).doc();
    await ref.set({ ...novo, status: 'pendente', criadoEm: agora, atualizadoEm: agora });
    return ref.id;
  } catch (erro) {
    logErro('criarPedido', erro);
    return null;
  }
}

export async function buscarPedido(id: string): Promise<Pedido | null> {
  const db = getDb();
  if (!db) return null;

  try {
    const snap = await db.collection(COLECAO).doc(id).get();
    if (!snap.exists) return null;
    return paraPedido(snap.id, snap.data() as Record<string, unknown>);
  } catch (erro) {
    logErro('buscarPedido', erro);
    return null;
  }
}

export async function registrarPagamentoDoPedido(pedidoId: string, pagamentoId: string): Promise<void> {
  const db = getDb();
  if (!db) return;

  try {
    await db.collection(COLECAO).doc(pedidoId).update({
      pagamentoId,
      atualizadoEm: new Date().toISOString(),
    });
  } catch (erro) {
    logErro('registrarPagamentoDoPedido', erro);
  }
}

export async function cancelarPedido(pedidoId: string, motivo: string): Promise<void> {
  const db = getDb();
  if (!db) return;

  try {
    await db.collection(COLECAO).doc(pedidoId).update({
      status: 'cancelado',
      motivoCancelamento: motivo,
      atualizadoEm: new Date().toISOString(),
    });
  } catch (erro) {
    logErro('cancelarPedido', erro);
  }
}

/** Marca o pedido como pago de forma idempotente (webhook e polling podem chamar juntos). */
export async function marcarPedidoPago(pedidoId: string, pagamentoId: string): Promise<boolean> {
  const db = getDb();
  if (!db) return false;

  try {
    const ref = db.collection(COLECAO).doc(pedidoId);
    return await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) return false;
      const status = snap.get('status') as StatusPedido;
      if (status === 'pago') return true;
      if (status !== 'pendente') return false;

      tx.update(ref, { status: 'pago', pagamentoId, atualizadoEm: new Date().toISOString() });
      return true;
    });
  } catch (erro) {
    logErro('marcarPedidoPago', erro);
    return false;
  }
}

/** Admin: avança o status pelos estados válidos. */
export async function avancarStatusPedido(pedidoId: string): Promise<boolean> {
  const db = getDb();
  if (!db) return false;

  const proximo: Partial<Record<StatusPedido, StatusPedido>> = {
    pago: 'pronto',
    pronto: 'finalizado',
  };

  try {
    const ref = db.collection(COLECAO).doc(pedidoId);
    return await db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) return false;
      const atual = snap.get('status') as StatusPedido;
      const novo = proximo[atual];
      if (!novo) return false;

      tx.update(ref, { status: novo, atualizadoEm: new Date().toISOString() });
      return true;
    });
  } catch (erro) {
    logErro('avancarStatusPedido', erro);
    return false;
  }
}

export async function listarPedidosDoUsuario(usuarioId: string): Promise<Pedido[] | null> {
  const db = getDb();
  if (!db) return null;

  try {
    // Sem orderBy para não exigir índice composto; a lista é pequena e ordenamos em memória.
    const snap = await db.collection(COLECAO).where('usuarioId', '==', usuarioId).limit(50).get();
    return snap.docs
      .map((doc) => paraPedido(doc.id, doc.data() as Record<string, unknown>))
      .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
  } catch (erro) {
    logErro('listarPedidosDoUsuario', erro);
    return null;
  }
}

export async function listarTodosPedidos(limite = 100): Promise<Pedido[] | null> {
  const db = getDb();
  if (!db) return null;

  try {
    const snap = await db.collection(COLECAO).orderBy('criadoEm', 'desc').limit(limite).get();
    return snap.docs.map((doc) => paraPedido(doc.id, doc.data() as Record<string, unknown>));
  } catch (erro) {
    logErro('listarTodosPedidos', erro);
    return null;
  }
}
