import { obterProduto } from './catalogo';
import type { ItemPedido } from './pedidos';

export const VALOR_MAXIMO = 50000; // trava de segurança — ajuste ao seu catálogo
export const MAXIMO_ITENS = 50;
export const MAXIMO_QUANTIDADE_POR_ITEM = 99;

interface ItemRecebido {
  id?: unknown;
  quantidade?: unknown;
}

export type ResultadoItens =
  | { ok: true; itens: ItemPedido[]; valorTotal: number }
  | { ok: false; erro: string };

/**
 * Valida os itens enviados pelo cliente contra o catálogo do servidor e
 * recalcula o total. O preço do cliente nunca é usado.
 */
export async function validarItens(brutos: unknown): Promise<ResultadoItens> {
  if (!Array.isArray(brutos) || brutos.length === 0 || brutos.length > MAXIMO_ITENS) {
    return { ok: false, erro: 'Itens do pedido inválidos.' };
  }

  const itens: ItemPedido[] = [];
  let valorCentavos = 0;

  for (const bruto of brutos as ItemRecebido[]) {
    const produto = typeof bruto?.id === 'string' ? await obterProduto(bruto.id) : null;
    const quantidade = bruto?.quantidade;
    if (
      !produto ||
      typeof quantidade !== 'number' ||
      !Number.isInteger(quantidade) ||
      quantidade < 1 ||
      quantidade > MAXIMO_QUANTIDADE_POR_ITEM
    ) {
      return { ok: false, erro: 'Item do pedido inválido.' };
    }

    itens.push({ produtoId: produto.id, nome: produto.nome, precoUnitario: produto.preco, quantidade });
    valorCentavos += Math.round(produto.preco * 100) * quantidade;
  }

  const valorTotal = valorCentavos / 100;
  if (valorTotal <= 0 || valorTotal > VALOR_MAXIMO) {
    return { ok: false, erro: 'Valor de pagamento inválido.' };
  }

  return { ok: true, itens, valorTotal };
}
