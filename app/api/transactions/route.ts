import { eq } from 'drizzle-orm';
import { db, initializeDatabase } from '@/lib/db';
import { customers, transactions } from '@/lib/db/schema';
import { apiError, getTransactions, transactionView, getMenus } from '@/lib/server-data';
import { unitPrice, type CartItem, type Drink } from '@/components/menu-data';
import type { Method } from '@/lib/types';
import { EXTRA_SHOT_PRICE } from '@/lib/menu-config';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  try {
    const date = new URL(request.url).searchParams.get('date');
    const rows = await getTransactions();
    return Response.json(date ? rows.filter(t => t.date.slice(0,10) === date) : rows);
  } catch { return apiError('Riwayat belum dapat dimuat.', 500); }
}
export async function POST(request: Request) {
  let body;
  try { body = await request.json(); } catch { return apiError('Data tidak valid.'); }
  if (!body || typeof body.requestId !== 'string' || !body.requestId || !Array.isArray(body.items) || !body.items.length) return apiError('Tambahkan menu terlebih dahulu.');
  const method = body.method as Method;
  if (!['Cash','QRIS','Transfer'].includes(method)) return apiError('Metode pembayaran tidak valid.');
  let drinks: Drink[];
  try { drinks = await getMenus(); } catch { return apiError('Menu belum dapat dimuat.', 500); }
  const items: CartItem[] = [];
  for (const item of body.items) {
    const drink = drinks.find(d => d.id === item?.drinkId);
    if (!drink || !drink.temperatures.includes(item.temperature) || !Number.isInteger(item.quantity) || item.quantity < 1 || !Number.isInteger(item.shots) || item.shots < 0 || item.shots > (drink.shots ? 3 : 0)) return apiError('Pilihan menu tidak tersedia.');
    if (drink.id === 'espresso' ? item.size !== null : item.size !== 240 && !(item.size === 500 && drink.largePrice)) return apiError('Ukuran menu tidak tersedia.');
    items.push({ drinkId:drink.id, temperature:item.temperature, size:item.size, shots:item.shots, quantity:item.quantity });
  }
  const snapshot = items.map(item => ({ ...item, name:drinks.find(d => d.id === item.drinkId)!.name, unitPrice:unitPrice(item, drinks, EXTRA_SHOT_PRICE) }));
  const total = snapshot.reduce((sum,item) => sum + item.unitPrice*item.quantity, 0);
  const received = method === 'Cash' ? body.received : null;
  if (method === 'Cash' && (!Number.isSafeInteger(received) || received < total)) return apiError('Nominal pembayaran masih kurang.');
  try {
    await initializeDatabase();
    const previous = await db.select().from(transactions).where(eq(transactions.requestId, body.requestId));
    if (previous.length) return Response.json(transactionView(previous[0]));
    const customer = body.customerId ? (await db.select().from(customers).where(eq(customers.id, String(body.customerId))))[0] : null;
    if (body.customerId && !customer) return apiError('Customer tidak ditemukan.');
    const [row] = await db.insert(transactions).values({ id:crypto.randomUUID(), requestId:body.requestId, date:new Date().toISOString(), items:snapshot, customer:customer || null, total, method, received, change:received === null ? null : received-total }).returning();
    return Response.json(transactionView(row), { status:201 });
  } catch {
    try {
      const previous = await db.select().from(transactions).where(eq(transactions.requestId, body.requestId));
      if (previous.length) return Response.json(transactionView(previous[0]));
    } catch {}
    return apiError('Transaksi belum dapat dikonfirmasi. Coba kembali.', 500);
  }
}


