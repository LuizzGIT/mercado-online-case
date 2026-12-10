import Decimal from 'decimal.js';
import { sequelize } from '../config/database';
import { Compra, ItemCompra, Produto } from '../models';
import { AppError } from '../errors/AppError';
import { CriarCompraInput } from '../validators/compra.validator';

export async function criarCompra(input: CriarCompraInput) {
  const quantidades = new Map<number, number>();
  for (const item of input.itens) {
    quantidades.set(item.produtoId, (quantidades.get(item.produtoId) ?? 0) + item.quantidade);
  }
  const ids = [...quantidades.keys()].sort((a, b) => a - b);

  return sequelize.transaction(async (t) => {
    const produtos = await Produto.findAll({
      where: { id: ids },
      order: [['id', 'ASC']],
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    const porId = new Map<number, Produto>(produtos.map((p) => [p.id, p] as [number, Produto]));

    let total = new Decimal(0);
    const linhas: { produto: Produto; quantidade: number; subtotal: Decimal }[] = [];

    for (const id of ids) {
      const produto = porId.get(id);
      if (!produto) {
        throw new AppError(`Produto ${id} não encontrado`, 404);
      }

      const quantidade = quantidades.get(id)!;
      if (produto.estoque < quantidade) {
        throw new AppError(
          `Estoque insuficiente para "${produto.nome}": disponível ${produto.estoque}, solicitado ${quantidade}`,
          409
        );
      }

      const subtotal = new Decimal(produto.preco).times(quantidade);
      total = total.plus(subtotal);
      linhas.push({ produto, quantidade, subtotal });
    }

    const compra = await Compra.create({ total: total.toFixed(2) }, { transaction: t });

    await ItemCompra.bulkCreate(
      linhas.map((l) => ({
        compraId: compra.id,
        produtoId: l.produto.id,
        quantidade: l.quantidade,
        precoUnitario: l.produto.preco,
      })),
      { transaction: t }
    );

    for (const l of linhas) {
      await l.produto.decrement('estoque', { by: l.quantidade, transaction: t });
    }

    return {
      id: compra.id,
      total: total.toFixed(2),
      createdAt: compra.createdAt,
      itens: linhas.map((l) => ({
        produtoId: l.produto.id,
        nome: l.produto.nome,
        quantidade: l.quantidade,
        precoUnitario: l.produto.preco,
        subtotal: l.subtotal.toFixed(2),
      })),
    };
  });
}

export async function listarCompras() {
  const compras = await Compra.findAll({
    include: [
      {
        model: ItemCompra,
        as: 'itens',
        include: [{ model: Produto, as: 'produto', attributes: ['nome'] }],
      },
    ],
    order: [
      ['createdAt', 'DESC'],
      ['id', 'DESC'],
      [{ model: ItemCompra, as: 'itens' }, 'id', 'ASC'],
    ],
  });

  return compras.map((compra) => ({
    id: compra.id,
    total: compra.total,
    createdAt: compra.createdAt,
    itens: (compra.itens ?? []).map((item) => ({
      produtoId: item.produtoId,
      nome: item.produto?.nome ?? '',
      quantidade: item.quantidade,
      precoUnitario: item.precoUnitario,
      subtotal: new Decimal(item.precoUnitario).times(item.quantidade).toFixed(2),
    })),
  }));
}