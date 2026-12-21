import { categories } from '@/components/menu-data';
import { EXTRA_SHOT_PRICE } from '@/lib/menu-config';
import { getMenus, apiError } from '@/lib/server-data';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  try { const drinks = await getMenus(); return Response.json({ categories:categories.filter(category => drinks.some(d => d.category === category)), drinks, extraShotPrice:EXTRA_SHOT_PRICE }); }
  catch { return apiError('Menu belum dapat dimuat. Periksa migrasi dan seed database.', 500); }
}
