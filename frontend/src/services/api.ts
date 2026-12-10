import { Compra, Produto } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('Não foi possível conectar ao servidor. Tente novamente.', 0);
  }

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(body?.erro ?? 'Erro inesperado', res.status);
  }

  return body as T;
}

export function listarProdutos(): Promise<Produto[]> {
  return request<Produto[]>('/produtos');
}

export function listarCompras(): Promise<Compra[]> {
  return request<Compra[]>('/compras');
}

export function finalizarCompra(
  itens: { produtoId: number; quantidade: number }[]
): Promise<Compra> {
  return request<Compra>('/compras', {
    method: 'POST',
    body: JSON.stringify({ itens }),
  });
}