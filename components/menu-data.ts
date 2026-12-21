export type Category = 'Milkhy Ways' | 'Manual Brew' | 'Black Coffee';
export type Temperature = 'Hot' | 'Iced';
export type Drink = { id: string; name: string; category: Category; price: number; temperatures: Temperature[]; largePrice?: number; shots?: boolean; color: string; art: string };
export const categories: Category[] = ['Milkhy Ways', 'Manual Brew', 'Black Coffee'];
export const drinks: Drink[] = [
  { id:'mont', name:'Mont Blanc', category:'Milkhy Ways', price:23000, temperatures:['Iced'], color:'#e6eee3', art:'cream' },
  { id:'latte', name:'Latte', category:'Milkhy Ways', price:18000, temperatures:['Hot','Iced'], shots:true, color:'#f3e6d2', art:'latte' },
  { id:'cappuccino', name:'Cappuccino', category:'Milkhy Ways', price:18000, temperatures:['Hot','Iced'], shots:true, color:'#e9e1ef', art:'cappuccino' },
  { id:'kopsu', name:'Pals Kopsu', category:'Milkhy Ways', price:15000, largePrice:26000, temperatures:['Iced'], shots:true, color:'#f2dfd1', art:'kopsu' },
  { id:'kopsuga', name:'Pals Kopsuga', category:'Milkhy Ways', price:18000, largePrice:28000, temperatures:['Iced'], shots:true, color:'#e5e9d6', art:'sugar' },
  { id:'v60', name:'V60', category:'Manual Brew', price:20000, temperatures:['Hot'], color:'#e7e9d9', art:'black' },
  { id:'japanese', name:'Japanese', category:'Manual Brew', price:20000, temperatures:['Iced'], color:'#dce9e7', art:'icedblack' },
  { id:'espresso', name:'Espresso', category:'Black Coffee', price:8000, temperatures:['Hot'], color:'#eedfce', art:'black' },
  { id:'americano', name:'Americano', category:'Black Coffee', price:12000, temperatures:['Hot','Iced'], color:'#e4eadc', art:'black' },
  { id:'longblack', name:'Long Black', category:'Black Coffee', price:12000, temperatures:['Hot','Iced'], color:'#e8e0d6', art:'black' },
  { id:'blackiced', name:'Black Iced', category:'Black Coffee', price:15000, temperatures:['Iced'], color:'#dce9e7', art:'icedblack' },
];
export const rupiah = (n: number) => 'Rp' + new Intl.NumberFormat('id-ID').format(n);
export type CartItem = { drinkId: string; temperature: Temperature; size: 240 | 500 | null; shots: number; quantity: number };
export const unitPrice = (item: CartItem, menu: Drink[] = drinks) => { const d = menu.find(x => x.id === item.drinkId)!; return (item.size === 500 ? d.largePrice! : d.price) + item.shots * 6000; };
export const itemKey = (item: CartItem) => `${item.drinkId}-${item.temperature}-${item.size}-${item.shots}`;

