import { asc, desc } from 'drizzle-orm';
import { db, initializeDatabase } from './db';
import { customers, transactions, menuItems } from './db/schema';
import type { Transaction } from './types';
export function transactionView(row: typeof transactions.$inferSelect): Transaction {
  return { id:row.id, number:'PALS-'+String(row.sequence).padStart(5,'0'), date:row.date, items:row.items, customer:row.customer, total:row.total, method:row.method, received:row.received, change:row.change };
}
export async function getCustomers() {
  await initializeDatabase();
  return db.select().from(customers);
}
export async function getTransactions() {
  await initializeDatabase();
  return (await db.select().from(transactions).orderBy(desc(transactions.sequence))).map(transactionView);
}
export function apiError(message: string, status = 400) {
  return Response.json({ error:message }, { status });
}
export async function getMenus() {
  await initializeDatabase();
  const rows = await db.select().from(menuItems).orderBy(asc(menuItems.name));
  return rows.map(row => ({ ...row, largePrice:row.largePrice ?? undefined }));
}
