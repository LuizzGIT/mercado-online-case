import { sequelize } from '../config/database';
import '../models';
import { seedProdutos } from './seed';

export async function initDatabase(): Promise<void> {
  await sequelize.authenticate();
  await sequelize.sync();
  await seedProdutos();
}