import request from 'supertest';
import app from '../src/app';
import { sequelize } from '../src/config/database';
import { Compra, ItemCompra, Produto } from '../src/models';

describe('POST /compras', () => {
  let produtoA: Produto; 
  let produtoB: Produto; 
  let semEstoque: Produto; 
  beforeEach(async () => {
    await sequelize.sync({ force: true });

    produtoA = await Produto.create({ nome: 'Produto A', preco: '0.10', estoque: 10 });
    produtoB = await Produto.create({ nome: 'Produto B', preco: '0.20', estoque: 5 });
    semEstoque = await Produto.create({ nome: 'Produto Esgotado', preco: '5.00', estoque: 0 });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  it('registra a compra com sucesso e diminui o estoque', async () => {
    const res = await request(app)
      .post('/compras')
      .send({
        itens: [
          { produtoId: produtoA.id, quantidade: 1 },
          { produtoId: produtoB.id, quantidade: 1 },
        ],
      });

    expect(res.status).toBe(201);
    expect(res.body.total).toBe('0.30'); 
    expect(res.body.itens).toHaveLength(2);

    await produtoA.reload();
    await produtoB.reload();
    expect(produtoA.estoque).toBe(9);
    expect(produtoB.estoque).toBe(4);

    expect(await Compra.count()).toBe(1);
    expect(await ItemCompra.count()).toBe(2);
  });

  it('recusa por falta de estoque e não altera nada no banco', async () => {
    const res = await request(app)
      .post('/compras')
      .send({
        itens: [
          { produtoId: produtoA.id, quantidade: 1 }, 
          { produtoId: semEstoque.id, quantidade: 1 },
        ],
      });

    expect(res.status).toBe(409);
    expect(res.body.erro).toContain('Produto Esgotado');

    await produtoA.reload();
    expect(produtoA.estoque).toBe(10); 
    expect(await Compra.count()).toBe(0);
    expect(await ItemCompra.count()).toBe(0);
  });

  describe('dados inválidos', () => {
    it.each([
      ['quantidade zero', 400, (id: number) => ({ itens: [{ produtoId: id, quantidade: 0 }] })],
      ['quantidade negativa', 400, (id: number) => ({ itens: [{ produtoId: id, quantidade: -2 }] })],
      ['carrinho vazio', 400, () => ({ itens: [] })],
      ['produto inexistente', 404, () => ({ itens: [{ produtoId: 9999, quantidade: 1 }] })],
    ])('recusa: %s', async (_nome, statusEsperado, montarCorpo) => {
      const res = await request(app).post('/compras').send(montarCorpo(produtoA.id));

      expect(res.status).toBe(statusEsperado);
      expect(res.body.erro).toBeDefined();
      expect(await Compra.count()).toBe(0);

      await produtoA.reload();
      expect(produtoA.estoque).toBe(10);
    });
  });

  it('não deixa o estoque ficar negativo com compras simultâneas', async () => {
    const ultimo = await Produto.create({ nome: 'Último item', preco: '1.00', estoque: 1 });
    const corpo = { itens: [{ produtoId: ultimo.id, quantidade: 1 }] };

    const [r1, r2] = await Promise.all([
      request(app).post('/compras').send(corpo),
      request(app).post('/compras').send(corpo),
    ]);

    expect([r1.status, r2.status].sort()).toEqual([201, 409]);

    await ultimo.reload();
    expect(ultimo.estoque).toBe(0);
    expect(await Compra.count()).toBe(1);
  });
});