export function getTestDatabase() {
  const base = process.env.DATABASE_URL;
  if (!base) throw new Error('DATABASE_URL não definida');

  const nomeBase = new URL(base).pathname.slice(1);
  const name = nomeBase.endsWith('_test') ? nomeBase : `${nomeBase}_test`;

  const url = new URL(base);
  url.pathname = `/${name}`;

  const admin = new URL(base);
  admin.pathname = '/postgres';

  return { name, url: url.toString(), adminUrl: admin.toString() };
}