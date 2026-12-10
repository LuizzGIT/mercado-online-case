import { Sequelize } from 'sequelize';
import { getTestDatabase } from './testDb';

export default async function globalSetup(): Promise<void> {
  const { name, adminUrl } = getTestDatabase();
  const admin = new Sequelize(adminUrl, { dialect: 'postgres', logging: false });

  const [rows] = await admin.query('SELECT 1 FROM pg_database WHERE datname = :name', {
    replacements: { name },
  });
  if (rows.length === 0) {
    await admin.query(`CREATE DATABASE "${name}"`);
  }

  await admin.close();
}