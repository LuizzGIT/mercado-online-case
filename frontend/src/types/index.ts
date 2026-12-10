export interface Produto {
  id: number;
  nome: string;
  preco: string;
  estoque: number;
}

export interface ItemCompra {
  produtoId: number;
  nome: string;
  quantidade: number;
  precoUnitario: string;
  subtotal: string;
}

export interface Compra {
  id: number;
  total: string;
  createdAt: string;
  itens: ItemCompra[];
}

export interface ItemCarrinho {
  produtoId: number;
  nome: string;
  preco: string;
  estoque: number;
  quantidade: number;
}