export interface Produto {
  id: string;
  nome: string;
  preco: number;
  descricao: string;
  imagemUrl: string;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

export interface Pedido {
  id: string;
  data: string;
  itens: ItemCarrinho[];
  valorTotal: number;
  metodoPagamento: 'PIX' | 'CARTAO';
  status: 'Pendente' | 'Pago' | 'Aguardando Retirada' | 'Finalizado';
  enderecoRetirada: string;
}