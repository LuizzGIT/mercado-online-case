import { Produto } from '../models';

export async function listarProdutos() {
  return Produto.findAll({ order: [['nome', 'ASC']] });
}