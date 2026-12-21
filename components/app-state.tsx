'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { type CartItem, type Drink, drinks as defaultDrinks, itemKey, unitPrice } from './menu-data';
import type { Customer, Method, Transaction } from '@/lib/types';
export type { Customer, Method, Transaction } from '@/lib/types';
export { normalizePhone } from '@/lib/types';
type Store = { drinks: Drink[]; cart: CartItem[]; customers: Customer[]; transactions: Transaction[]; customer: Customer | null };
const initial: Store = { drinks:defaultDrinks, cart: [], customers: [], transactions: [], customer: null };
type Context = Store & {
  total: number;
  addItem: (item: CartItem, editIndex?: number) => void;
  changeQuantity: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  clearCart: () => void;
  selectCustomer: (customer: Customer | null) => void;
  saveCustomer: (customer: Customer) => Promise<boolean>;
  complete: (method: Method, received: number | null, requestId: string) => Promise<Transaction | null>;
};
const AppContext = createContext<Context | null>(null);
async function readResponse<T>(response: Response): Promise<T> {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Permintaan gagal. Coba kembali.');
  return data as T;
}
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<Store>(initial);
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState('');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pals-coffemate-v2-cart');
      if (saved) { const data = JSON.parse(saved); setStore(s => ({ ...s, cart:data.cart || [], customer:data.customer || null })); }
    } catch {}
    setReady(true);
    let active = true;
    Promise.all([
      fetch('/api/menus', { cache:'no-store' }).then(r => readResponse<{ drinks:Drink[] }>(r)),
      fetch('/api/customers', { cache:'no-store' }).then(r => readResponse<Customer[]>(r)),
      fetch('/api/transactions', { cache:'no-store' }).then(r => readResponse<Transaction[]>(r))
    ]).then(([menu, customers, transactions]) => {
      if (active) setStore(s => ({ ...s, drinks:menu.drinks, customers, transactions, customer:s.customer ? customers.find(c => c.id === s.customer?.id) || null : null }));
    }).catch(() => { if (active) setLoadError('Database belum dapat dimuat. Muat ulang halaman untuk mencoba kembali.'); });
    return () => { active = false; };
  }, []);
  useEffect(() => { if (ready) { try { localStorage.setItem('pals-coffemate-v2-cart', JSON.stringify({ cart:store.cart, customer:store.customer })); } catch {} } }, [store.cart, store.customer, ready]);
  const total = store.cart.reduce((sum, item) => sum + unitPrice(item, store.drinks) * item.quantity, 0);
  const addItem = (item: CartItem, editIndex?: number) => setStore(s => {
    const cart = s.cart.filter((_, i) => i !== editIndex);
    const match = cart.findIndex(x => itemKey(x) === itemKey(item));
    if (match >= 0) cart[match] = { ...cart[match], quantity: cart[match].quantity + item.quantity };
    else if (editIndex !== undefined) cart.splice(editIndex, 0, item);
    else cart.push(item);
    return { ...s, cart };
  });
  const changeQuantity = (index: number, delta: number) => setStore(s => ({ ...s, cart:s.cart.map((x,i) => i === index ? { ...x, quantity:Math.max(1,x.quantity+delta) } : x) }));
  const removeItem = (index: number) => setStore(s => ({ ...s, cart:s.cart.filter((_,i) => i !== index) }));
  const clearCart = () => setStore(s => ({ ...s, cart:[], customer:null }));
  const selectCustomer = (customer: Customer | null) => setStore(s => ({ ...s, customer }));
  const saveCustomer = async (customer: Customer) => {
    const response = await fetch('/api/customers', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(customer) });
    if (response.status === 409) return false;
    const created = await readResponse<Customer>(response);
    setStore(s => ({ ...s, customers:[...s.customers, created] }));
    return true;
  };
  const complete = async (method: Method, received: number | null, requestId: string) => {
    if (!store.cart.length) return null;
    const response = await fetch('/api/transactions', { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ requestId, items:store.cart, customerId:store.customer?.id || null, method, received }) });
    const transaction = await readResponse<Transaction>(response);
    setStore(s => ({ ...s, cart:[], customer:null, transactions:[transaction, ...s.transactions.filter(t => t.id !== transaction.id)] }));
    return transaction;
  };
  return <AppContext.Provider value={{ ...store, total, addItem, changeQuantity, removeItem, clearCart, selectCustomer, saveCustomer, complete }}>
    {loadError && <div role="alert" className="bg-amber-50 px-5 py-3 text-center text-sm text-amber-900">{loadError}</div>}
    {children}
  </AppContext.Provider>;
}
export function useApp() { const context = useContext(AppContext); if (!context) throw new Error('AppProvider required'); return context; }

