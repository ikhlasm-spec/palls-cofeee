import { db, initializeDatabase } from '@/lib/db';
import { menuItems } from '@/lib/db/schema';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    await initializeDatabase();
    await db.select({ id:menuItems.id }).from(menuItems).limit(1);
    return Response.json({ status:'ok' });
  } catch {
    return Response.json({ status:'unavailable' }, { status:503 });
  }
}
