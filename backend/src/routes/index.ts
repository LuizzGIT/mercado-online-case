import { Router } from 'express';
import { listarProdutos } from '../controllers/produtos.controller';
import { criarCompra, listarCompras } from '../controllers/compras.controller';

const router = Router();

router.get('/produtos', listarProdutos);

router.get('/compras', listarCompras);
router.post('/compras', criarCompra);

export default router;