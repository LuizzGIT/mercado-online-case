import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { Compra } from '../types';
import { formatarMoeda } from '../utils/formatarMoeda';

export default function HistoricoLista({ compras }: { compras: Compra[] }) {
  if (compras.length === 0) {
    return <Typography sx={{ color: 'text.secondary' }}>Nenhuma compra realizada ainda.</Typography>;
  }

  return (
    <Stack spacing={2}>
      {compras.map((compra) => (
        <Card key={compra.id} variant="outlined">
          <CardContent>
            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography sx={{ fontWeight: 'bold' }}>
                Compra #{compra.id} · {new Date(compra.createdAt).toLocaleString('pt-BR')}
              </Typography>
              <Typography sx={{ fontWeight: 'bold' }}>{formatarMoeda(compra.total)}</Typography>
            </Stack>

            <Box component="ul" sx={{ m: 0, mt: 1, pl: 3 }}>
              {compra.itens.map((item) => (
                <li key={item.produtoId}>
                  {item.quantidade}x {item.nome} ({formatarMoeda(item.precoUnitario)}) ={' '}
                  {formatarMoeda(item.subtotal)}
                </li>
              ))}
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}