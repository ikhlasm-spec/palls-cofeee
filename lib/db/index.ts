import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';
import * as schema from './schema';
const sql = postgres(process.env.DATABASE_URL || 'postgres://localhost:5433/pals_coffemate', { max:10, connect_timeout:5 });
export const db = drizzle(sql, { schema });
export const closeDatabase = () => sql.end();
let connection: Promise<void> | undefined;
export function initializeDatabase() {
  if (!process.env.DATABASE_URL) return Promise.reject(new Error('DATABASE_URL is required.'));
  if (!connection) connection = sql`select 1`.then(() => {}).catch(error => { connection = undefined; throw error; });
  return connection;
}
