import { categories } from '@/components/menu-data';
import { getMenus, apiError } from '@/lib/server-data';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  try { return Response.json({ categories, drinks:await getMenus(), extraShotPrice:6000 }); }
  catch { return apiError('Menu belum dapat dimuat. Periksa migrasi dan seed database.', 500); }
}
