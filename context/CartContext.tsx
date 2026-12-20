'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Produto, ItemCarrinho } from '@/lib/types';

const CHAVE_CARRINHO = 'clc-carrinho';

function carrinhoValido(dados: unknown): ItemCarrinho[] | null {
  if (!Array.isArray(dados)) return null;
  const itens = dados.filter(
    (i) =>
      i?.produto?.id &&
      typeof i.produto.nome === 'string' &&
      Number.isFinite(i.produto.preco) &&
      Number.isInteger(i.quantidade) &&
      i.quantidade > 0
  );
  return itens.length ? itens : null;
}

interface CartContextType {
  itens: ItemCarrinho[];
  adicionarAoCarrinho: (produto: Produto, quantidade?: number) => void;
  removerDoCarrinho: (produtoId: string) => void;
  alterarQuantidade: (produtoId: string, delta: number) => void;
  limparCarrinho: () => void;
  valorTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);

  // Recupera o carrinho depois de um redirecionamento (ex.: checkout da Stripe).
  useEffect(() => {
    try {
      const salvo = sessionStorage.getItem(CHAVE_CARRINHO);
      if (!salvo) return;
      const recuperados = carrinhoValido(JSON.parse(salvo));
      // Sincroniza uma vez com o armazenamento do navegador depois da hidratação:
      // ler no inicializador do useState causaria divergência entre servidor e cliente.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (recuperados) setItens(recuperados);
    } catch {
      // storage indisponível ou conteúdo inválido: segue sem persistência
    }
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(CHAVE_CARRINHO, JSON.stringify(itens));
    } catch {
      // storage indisponível: segue sem persistência
    }
  }, [itens]);

  const adicionarAoCarrinho = (produto: Produto, quantidade = 1) => {
    setItens((prev) => {
      const existe = prev.find((item) => item.produto.id === produto.id);
      if (existe) {
        return prev.map((item) =>
          item.produto.id === produto.id
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      }
      return [...prev, { produto, quantidade }];
    });
  };

  const removerDoCarrinho = (produtoId: string) => {
    setItens((prev) => prev.filter((item) => item.produto.id !== produtoId));
  };

  const alterarQuantidade = (produtoId: string, delta: number) => {
    setItens((prev) =>
      prev
        .map((item) =>
          item.produto.id === produtoId
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const limparCarrinho = () => setItens([]);

  const valorTotal = itens.reduce(
    (acc, item) => acc + item.produto.preco * item.quantidade,
    0
  );

  return (
    <CartContext.Provider
      value={{ itens, adicionarAoCarrinho, removerDoCarrinho, alterarQuantidade, limparCarrinho, valorTotal }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de CartProvider');
  return context;
}
