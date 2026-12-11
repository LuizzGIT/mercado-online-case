'use client';

import { useCallback, useEffect, useState } from 'react';
import { Alert, Box, Container, Divider, Stack, Typography } from '@mui/material';
import Carrinho from '../components/Carrinho';
import HistoricoLista from '../components/HistoricoLista';
import ProdutoCard from '../components/ProdutoCard';
import { finalizarCompra, listarCompras, listarProdutos } from '../services/api';
import { Compra, ItemCarrinho, Produto } from '../types';
import { formatarMoeda } from '../utils/formatarMoeda';

function mensagemDeErro(err: unknown): string {
  return err instanceof Error ? err.message : 'Erro inesperado';
}

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [compras, setCompras] = useState<Compra[]>([]);
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const carregarDados = useCallback(async () => {
    try {
      const [listaProdutos, listaCompras] = await Promise.all([listarProdutos(), listarCompras()]);
      setProdutos(listaProdutos);
      setCompras(listaCompras);
    } catch (err) {
      setErro(mensagemDeErro(err));
    }
  }, []);

  useEffect(() => {
    Promise.all([listarProdutos(), listarCompras()])
      .then(([listaProdutos, listaCompras]) => {
        setProdutos(listaProdutos);
        setCompras(listaCompras);
      })
      .catch((err) => setErro(mensagemDeErro(err)));
  }, []);

  function adicionar(produto: Produto, quantidade: number) {
    setErro(null);
    setSucesso(null);
    setCarrinho((atual) => {
      const existente = atual.find((i) => i.produtoId === produto.id);
      if (existente) {
        return atual.map((i) =>
          i.produtoId === produto.id
            ? { ...i, quantidade: Math.min(i.quantidade + quantidade, i.estoque) }
            : i
        );
      }
      return [
        ...atual,
        {
          produtoId: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          estoque: produto.estoque,
          quantidade: Math.min(quantidade, produto.estoque),
        },
      ];
    });
  }

  function alterarQuantidade(produtoId: number, quantidade: number) {
    setCarrinho((atual) =>
      atual.map((i) =>
        i.produtoId === produtoId
          ? { ...i, quantidade: Math.max(1, Math.min(quantidade, i.estoque)) }
          : i
      )
    );
  }

  function remover(produtoId: number) {
    setCarrinho((atual) => atual.filter((i) => i.produtoId !== produtoId));
  }

  async function finalizar() {
    setErro(null);
    setSucesso(null);
    setEnviando(true);
    try {
      const compra = await finalizarCompra(
        carrinho.map((i) => ({ produtoId: i.produtoId, quantidade: i.quantidade }))
      );
      setCarrinho([]);
      setSucesso(`Compra #${compra.id} finalizada com sucesso! Total: ${formatarMoeda(compra.total)}`);
      await carregarDados();
    } catch (err) {
      setErro(mensagemDeErro(err));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600, mb: 3 }}>
          Mercado Online
        </Typography>

        {erro && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErro(null)}>
            {erro}
          </Alert>
        )}
        {sucesso && (
          <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSucesso(null)}>
            {sucesso}
          </Alert>
        )}

        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
            alignItems: 'start',
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
              Produtos
            </Typography>
            <Stack spacing={2}>
              {produtos.map((produto) => (
                <ProdutoCard key={produto.id} produto={produto} onAdicionar={adicionar} />
              ))}
            </Stack>
          </Box>

          <Carrinho
            itens={carrinho}
            enviando={enviando}
            onAlterar={alterarQuantidade}
            onRemover={remover}
            onFinalizar={finalizar}
          />
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
          Histórico de compras
        </Typography>
        <HistoricoLista compras={compras} />
      </Container>
    </Box>
  );
}