import Decimal from 'decimal.js';
import { ItemCarrinho } from '../types';

export function calcularSubtotal(item: ItemCarrinho): string {
  return new Decimal(item.preco).times(item.quantidade).toFixed(2);
}

export function calcularTotal(itens: ItemCarrinho[]): string {
  return itens
    .reduce((soma, item) => soma.plus(calcularSubtotal(item)), new Decimal(0))
    .toFixed(2);
}