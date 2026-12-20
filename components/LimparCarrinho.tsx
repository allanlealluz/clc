'use client';

import { useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';

/**
 * Limpa o carrinho uma única vez, depois que o servidor confirmou
 * que o pagamento da sessão da Stripe foi aprovado.
 */
export default function LimparCarrinho() {
  const { limparCarrinho } = useCart();
  const feito = useRef(false);

  useEffect(() => {
    if (feito.current) return;
    feito.current = true;
    limparCarrinho();
    // Executa apenas na montagem: limpar uma vez é suficiente.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
