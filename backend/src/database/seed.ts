import { Produto } from '../models';

const produtos = [
  { nome: 'Arroz 5kg', preco: '28.90', estoque: 50 },
  { nome: 'Feijão carioca 1kg', preco: '7.99', estoque: 80 },
  { nome: 'Macarrão espaguete 500g', preco: '5.49', estoque: 120 },
  { nome: 'Óleo de soja 900ml', preco: '6.99', estoque: 40 },
  { nome: 'Açúcar refinado 1kg', preco: '4.59', estoque: 60 },
  { nome: 'Café torrado 500g', preco: '18.90', estoque: 25 },
  { nome: 'Leite integral 1L', preco: '5.49', estoque: 100 },
  { nome: 'Pão de forma', preco: '8.99', estoque: 15 },
  { nome: 'Biscoito recheado', preco: '2.99', estoque: 5 },
  { nome: 'Queijo mussarela 200g', preco: '14.90', estoque: 3 },
  { nome: 'Chocolate ao leite 90g', preco: '4.99', estoque: 0 },
  { nome: 'Refrigerante 2L', preco: '8.99', estoque: 0 },
];

export async function seedProdutos(): Promise<void> {
  const total = await Produto.count();
  if (total > 0) return;

  await Produto.bulkCreate(produtos);
  console.log(`Seed: ${produtos.length} produtos criados`);
}