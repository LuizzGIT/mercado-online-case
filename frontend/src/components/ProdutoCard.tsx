import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Stack, TextField, Typography } from '@mui/material';
import { Produto } from '../types';
import { formatarMoeda } from '../utils/formatarMoeda';

interface Props {
  produto: Produto;
  onAdicionar: (produto: Produto, quantidade: number) => void;
}

export default function ProdutoCard({ produto, onAdicionar }: Props) {
  const [quantidade, setQuantidade] = useState(1);
  const esgotado = produto.estoque <= 0;

  function alterarQuantidade(valor: string) {
    const numero = Math.floor(Number(valor));
    if (Number.isNaN(numero)) return;
    setQuantidade(Math.max(1, Math.min(numero, produto.estoque)));
  }

  return (
    <Card variant="outlined" sx={{ opacity: esgotado ? 0.6 : 1 }}>      <CardContent>
        <Stack
          direction="row"
          spacing={2}
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Box>
            <Typography variant="h6">{produto.nome}</Typography>
            <Typography sx={{ color: 'text.secondary' }}>{formatarMoeda(produto.preco)}</Typography>
            {esgotado ? (
              <Chip label="Esgotado" color="error" size="small" sx={{ mt: 0.5 }} />
            ) : (
              <Typography variant="body2">Disponível: {produto.estoque}</Typography>
            )}
          </Box>

          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <TextField
              type="number"
              size="small"
              label="Qtd"
              value={quantidade}
              disabled={esgotado}
              onChange={(e) => alterarQuantidade(e.target.value)}
              slotProps={{ htmlInput: { min: 1, max: produto.estoque } }}
              sx={{ width: 90 }}
            />
            <Button
              variant="contained"
              disabled={esgotado}
              onClick={() => onAdicionar(produto, quantidade)}
            >
              Adicionar
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}