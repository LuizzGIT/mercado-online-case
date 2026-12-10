import { z } from 'zod';

export const criarCompraSchema = z.object({
  itens: z
    .array(
      z.object({
        produtoId: z.number().int('produtoId deve ser inteiro').positive('produtoId inválido'),
        quantidade: z.number().int('A quantidade deve ser inteira').positive('A quantidade deve ser maior que zero'),
      })
    )
    .min(1, 'O carrinho não pode estar vazio'),
});

export type CriarCompraInput = z.infer<typeof criarCompraSchema>;