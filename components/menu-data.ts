export type Category = 'Milkhy Ways' | 'Manual Brew' | 'Black Coffee';
export type Temperature = 'Hot' | 'Iced';
export type Drink = { id: string; name: string; category: Category; price: number; temperatures: Temperature[]; largePrice?: number; shots?: boolean; color: string; art: string };
export const categories: Category[] = ['Milkhy Ways', 'Manual Brew', 'Black Coffee'];

export const rupiah = (n: number) => 'Rp' + new Intl.NumberFormat('id-ID').format(n);
export type CartItem = { drinkId: string; temperature: Temperature; size: 240 | 500 | null; shots: number; quantity: number };
export const unitPrice = (item: CartItem, menu: Drink[], extraShotPrice: number) => { const d = menu.find(x => x.id === item.drinkId)!; return (item.size === 500 ? d.largePrice! : d.price) + item.shots * extraShotPrice; };
export const itemKey = (item: CartItem) => `${item.drinkId}-${item.temperature}-${item.size}-${item.shots}`;


