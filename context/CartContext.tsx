'use client';

import React, { createContext, useContext, useState } from 'react';
import { Produto, ItemCarrinho } from '@/lib/types';

interface CartContextType {
  itens: ItemCarrinho[];
  adicionarAoCarrinho: (produto: Produto, quantidade?: number) => void;
  removerDoCarrinho: (produtoId: string) => void;
  limparCarrinho: () => void;
  valorTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);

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

  const limparCarrinho = () => setItens([]);

  const valorTotal = itens.reduce(
    (acc, item) => acc + item.produto.preco * item.quantidade,
    0
  );

  return (
    <CartContext.Provider
      value={{ itens, adicionarAoCarrinho, removerDoCarrinho, limparCarrinho, valorTotal }}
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