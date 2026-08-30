import { Produto } from './types';

export const PRODUTOS_MOCK: Record<string, Produto> = {
  '1': {
    id: '1',
    nome: 'Camiseta CLC Classic',
    preco: 89.9,
    descricao: 'Camiseta 100% algodão penteado com modelagem oversized e acabamento de altíssima qualidade.',
    imagemUrl: 'https://placehold.co/600x600/7e22ce/ffffff?text=Camiseta+CLC',
  },
  '2': {
    id: '2',
    nome: 'Boné CLC Minimal',
    preco: 59.9,
    descricao: 'Boné aba curva em sarja resistente com fecho ajustável e bordado frontal discreto.',
    imagemUrl: 'https://placehold.co/600x600/7e22ce/ffffff?text=Bone+CLC',
  },
};

export const LISTA_PRODUTOS: Produto[] = Object.values(PRODUTOS_MOCK);