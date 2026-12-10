import { getTestDatabase } from './testDb';

process.env.DATABASE_URL = getTestDatabase().url;