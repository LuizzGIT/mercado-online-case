import { Box, Button, Card, CardContent, Divider, Stack, TextField, Typography } from '@mui/material';
import { ItemCarrinho } from '../types';
import { calcularSubtotal, calcularTotal } from '../utils/calculos';
import { formatarMoeda } from '../utils/formatarMoeda';

interface Props {
  itens: ItemCarrinho[];
  enviando: boolean;
  onAlterar: (produtoId: number, quantidade: number) => void;
  onRemover: (produtoId: number) => void;
  onFinalizar: () => void;
}

export default function Carrinho({ itens, enviando, onAlterar, onRemover, onFinalizar }: Props) {
  return (
    <Card variant="outlined" sx={{ position: { md: 'sticky' }, top: { md: 16 } }}>      <CardContent>
        <Typography variant="h6" gutterBottom>
          Carrinho
        </Typography>

        {itens.length === 0 ? (
          <Typography sx={{ color: 'text.secondary' }}>Seu carrinho está vazio.</Typography>
        ) : (
          <Stack spacing={2} divider={<Divider flexItem />}>
            {itens.map((item) => (
              <Box key={item.produtoId}>
                <Typography>{item.nome}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {formatarMoeda(item.preco)} cada
                </Typography>

                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
                  <TextField
                    type="number"
                    size="small"
                    value={item.quantidade}
                    onChange={(e) => {
                      const numero = Math.floor(Number(e.target.value));
                      if (!Number.isNaN(numero)) onAlterar(item.produtoId, numero);
                    }}
                    slotProps={{ htmlInput: { min: 1, max: item.estoque } }}
                    sx={{ width: 80 }}
                  />
                  <Typography sx={{ flexGrow: 1 }}>
                    Subtotal: {formatarMoeda(calcularSubtotal(item))}
                  </Typography>
                  <Button color="error" size="small" onClick={() => onRemover(item.produtoId)}>
                    Remover
                  </Button>
                </Stack>
              </Box>
            ))}
          </Stack>
        )}

        <Divider sx={{ my: 2 }} />
        <Typography variant="h6">Total: {formatarMoeda(calcularTotal(itens))}</Typography>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          disabled={itens.length === 0 || enviando}
          onClick={onFinalizar}
        >
          {enviando ? 'Finalizando...' : 'Finalizar compra'}
        </Button>
      </CardContent>
    </Card>
  );
}