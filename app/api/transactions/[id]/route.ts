import { eq } from 'drizzle-orm';
import { db, initializeDatabase } from '@/lib/db';
import { transactions } from '@/lib/db/schema';
import { apiError, transactionView } from '@/lib/server-data';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    await initializeDatabase();
    const { id } = await context.params;
    const [row] = await db.select().from(transactions).where(eq(transactions.id,id));
    return row ? Response.json(transactionView(row)) : apiError('Transaksi tidak ditemukan.', 404);
  } catch { return apiError('Transaksi belum dapat dimuat.', 500); }
}

