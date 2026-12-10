import { NextFunction, Request, Response } from 'express';
import * as produtosService from '../services/produtos.service';

export async function listarProdutos(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const produtos = await produtosService.listarProdutos();
    res.json(produtos);
  } catch (err) {
    next(err);
  }
}