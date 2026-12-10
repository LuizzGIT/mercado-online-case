import { NextFunction, Request, Response } from 'express';
import { AppError } from '../errors/AppError';
import { criarCompraSchema } from '../validators/compra.validator';
import * as comprasService from '../services/compras.service';

export async function criarCompra(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = criarCompraSchema.safeParse(req.body);
    if (!parsed.success) {
      const detalhes = parsed.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join('; ');
      throw new AppError(`Dados inválidos (${detalhes})`, 400);
    }

    const compra = await comprasService.criarCompra(parsed.data);
    res.status(201).json(compra);
  } catch (err) {
    next(err);
  }
}

export async function listarCompras(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const compras = await comprasService.listarCompras();
    res.json(compras);
  } catch (err) {
    next(err);
  }
}