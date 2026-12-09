import app from './app';
import { initDatabase } from './database/init';

const PORT = Number(process.env.PORT) || 3001;

async function start() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Falha ao iniciar a API:', err);
  process.exit(1);
});