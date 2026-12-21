import { eq } from 'drizzle-orm';
import { db, initializeDatabase } from '@/lib/db';
import { customers } from '@/lib/db/schema';
import { apiError, getCustomers } from '@/lib/server-data';
import { normalizePhone } from '@/lib/types';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  try {
    const query = new URL(request.url).searchParams.get('q')?.toLowerCase().trim() || '';
    const rows = await getCustomers();
    return Response.json(rows.filter(c => (c.name+' '+c.nickname+' '+c.phone).toLowerCase().includes(query)));
  } catch { return apiError('Data customer belum dapat dimuat.', 500); }
}
export async function POST(request: Request) {
  let body;
  try { body = await request.json(); } catch { return apiError('Data tidak valid.'); }
  if (!body || typeof body.name !== 'string' || typeof body.nickname !== 'string' || typeof body.phone !== 'string' || typeof body.birthday !== 'string') return apiError('Lengkapi semua kolom yang wajib diisi.');
  const name = body.name.trim(), nickname = body.nickname.trim(), phone = normalizePhone(body.phone), birthday = body.birthday;
  const today = new Date().toISOString().slice(0,10);
  if (!name || !nickname) return apiError('Lengkapi semua kolom yang wajib diisi.');
  if (!/^628[0-9]{8,11}$/.test(phone)) return apiError('Nomor handphone tidak valid.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthday) || birthday > today || Number.isNaN(Date.parse(birthday)) || new Date(birthday).toISOString().slice(0,10) !== birthday) return apiError('Tanggal lahir tidak valid.');
  try {
    await initializeDatabase();
    const existing = await db.select().from(customers).where(eq(customers.phone, '+'+phone));
    if (existing.length) return Response.json({ error:'Nomor handphone sudah terdaftar.', customer:existing[0] }, { status:409 });
    const [created] = await db.insert(customers).values({ id:crypto.randomUUID(), name, nickname, phone:'+'+phone, birthday }).returning();
    return Response.json(created, { status:201 });
  } catch { return apiError('Customer belum dapat disimpan.', 500); }
}

