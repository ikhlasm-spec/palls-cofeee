import 'dotenv/config';
import { db, closeDatabase } from '../lib/db';
import { menuItems } from '../lib/db/schema';
import { drinks } from '../components/menu-data';
async function seed() {
  await db.insert(menuItems).values(drinks.map(d => ({
    id:d.id, name:d.name, category:d.category, price:d.price, temperatures:d.temperatures,
    largePrice:d.largePrice ?? null, shots:!!d.shots, color:d.color, art:d.art,
  }))).onConflictDoNothing();
  console.log('Menu seed completed.');
}
seed().catch(error => { console.error(error); process.exitCode = 1; }).finally(closeDatabase);
