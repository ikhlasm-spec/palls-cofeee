'use client';
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { type CartItem, type Drink, type Category, itemKey, unitPrice } from './menu-data';
import type { Customer, Method, Transaction } from '@/lib/types';
import { api, ApiError } from '@/lib/api/client';
export type { Customer, Method, Transaction } from '@/lib/types';
export { normalizePhone } from '@/lib/types';
type Store = { categories: Category[]; extraShotPrice: number; drinks: Drink[]; cart: CartItem[]; customers: Customer[]; transactions: Transaction[]; customer: Customer | null };
type ApiStatus = 'loading' | 'ready' | 'error';
const initial: Store = { categories:[], extraShotPrice:0, drinks:[], cart:[], customers:[], transactions:[], customer:null };
type Context = Store & {
  total: number; apiStatus: ApiStatus; reload: () => Promise<void>;
  addItem: (item: CartItem, editIndex?: number) => void;
  changeQuantity: (index: number, delta: number) => void;
  removeItem: (index: number) => void;
  clearCart: () => void;
  selectCustomer: (customer: Customer | null) => void;
  saveCustomer: (customer: Customer) => Promise<boolean>;
  complete: (method: Method, received: number | null, requestId: string) => Promise<Transaction | null>;
};
const AppContext = createContext<Context | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<Store>(initial);
  const [ready, setReady] = useState(false);
  const [apiStatus, setApiStatus] = useState<ApiStatus>('loading');
  const [loadError, setLoadError] = useState('');
  const [auxiliaryError, setAuxiliaryError] = useState(false);
  const savedCart = useRef<{ cart:CartItem[]; customer:Customer | null } | null>(null);
  const pending = useRef<AbortController | null>(null);
  const reload = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setApiStatus('loading'); setLoadError(''); setAuxiliaryError(false);
    try {
      const auxiliary = Promise.allSettled([
        api.customers.list('', controller.signal),
        api.transactions.list('', controller.signal),
      ]);
      const menu = await api.menus.list(controller.signal);
      if (controller.signal.aborted) return;
      const saved = savedCart.current;
      savedCart.current = null;
      setStore(s => {
        const cart = (saved?.cart ?? s.cart).filter(item => {
          const drink = menu.drinks.find(d => d.id === item.drinkId);
          return drink && drink.temperatures.includes(item.temperature)
            && (drink.id === 'espresso' ? item.size === null : item.size === 240 || (item.size === 500 && !!drink.largePrice))
            && Number.isInteger(item.quantity) && item.quantity > 0
            && Number.isInteger(item.shots) && item.shots >= 0 && item.shots <= (drink.shots ? 3 : 0);
        });
        return { ...s, categories:menu.categories, extraShotPrice:menu.extraShotPrice, drinks:menu.drinks, cart,
          customer:saved ? saved.customer : s.customer };
      });
      setReady(true);
      setApiStatus('ready');
      const [customerResult, transactionResult] = await auxiliary;
      if (controller.signal.aborted) return;
      setAuxiliaryError(customerResult.status === 'rejected' || transactionResult.status === 'rejected');
      setStore(s => {
        const customers = customerResult.status === 'fulfilled' ? customerResult.value : s.customers;
        const transactions = transactionResult.status === 'fulfilled'
          ? [...s.transactions.filter(t => !transactionResult.value.some(x => x.id === t.id)), ...transactionResult.value]
          : s.transactions;
        return { ...s, customers, transactions,
          customer:s.customer && customerResult.status === 'fulfilled' ? customers.find(c => c.id === s.customer?.id) || null : s.customer };
      });
    } catch (error) {
      if (controller.signal.aborted) return;
      setApiStatus('error');
      setLoadError(error instanceof Error ? error.message : 'Data belum dapat dimuat.');
    }
  }, []);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pals-coffemate-v2-cart');
      if (saved) {
        const data = JSON.parse(saved);
        savedCart.current = { cart:Array.isArray(data.cart) ? data.cart : [], customer:data.customer || null };
      }
    } catch {}
    void reload();
    return () => pending.current?.abort();
  }, [reload]);
  useEffect(() => {
    if (ready) {
      try { localStorage.setItem('pals-coffemate-v2-cart', JSON.stringify({ cart:store.cart, customer:store.customer })); } catch {}
    }
  }, [store.cart, store.customer, ready]);
  const total = store.cart.reduce((sum, item) => sum + unitPrice(item, store.drinks, store.extraShotPrice) * item.quantity, 0);
  const addItem = (item: CartItem, editIndex?: number) => setStore(s => {
    const cart = s.cart.filter((_, i) => i !== editIndex);
    const match = cart.findIndex(x => itemKey(x) === itemKey(item));
    if (match >= 0) cart[match] = { ...cart[match], quantity:cart[match].quantity + item.quantity };
    else if (editIndex !== undefined) cart.splice(editIndex, 0, item);
    else cart.push(item);
    return { ...s, cart };
  });
  const changeQuantity = (index: number, delta: number) => setStore(s => ({ ...s, cart:s.cart.map((x,i) => i === index ? { ...x, quantity:Math.max(1,x.quantity+delta) } : x) }));
  const removeItem = (index: number) => setStore(s => ({ ...s, cart:s.cart.filter((_,i) => i !== index) }));
  const clearCart = () => setStore(s => ({ ...s, cart:[], customer:null }));
  const selectCustomer = (customer: Customer | null) => setStore(s => ({ ...s, customer }));
  const saveCustomer = async (customer: Customer) => {
    try {
      const created = await api.customers.create(customer);
      setStore(s => ({ ...s, customers:[...s.customers, created] }));
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        const existing = error.details.customer;
        if (existing) setStore(s => ({ ...s, customers:[...s.customers.filter(c => c.id !== existing.id), existing] }));
        return false;
      }
      throw error;
    }
  };
  const complete = async (method: Method, received: number | null, requestId: string) => {
    if (!store.cart.length) return null;
    const transaction = await api.transactions.create({ requestId, items:store.cart, customerId:store.customer?.id || null, method, received });
    setStore(s => ({ ...s, cart:[], customer:null, transactions:[transaction, ...s.transactions.filter(t => t.id !== transaction.id)] }));
    return transaction;
  };
  return <AppContext.Provider value={{ ...store, total, apiStatus, reload, addItem, changeQuantity, removeItem, clearCart, selectCustomer, saveCustomer, complete }}>
    {apiStatus === 'error' && <div role="alert" className="flex flex-wrap items-center justify-center gap-3 bg-amber-50 px-5 py-3 text-sm text-amber-900">
      <span>{loadError}</span><button onClick={() => void reload()} className="rounded-lg border border-amber-300 px-3 py-1 font-semibold">Coba lagi</button>
    </div>}
    {apiStatus === 'ready' && auxiliaryError && <div role="alert" className="flex flex-wrap items-center justify-center gap-3 bg-amber-50 px-5 py-3 text-sm text-amber-900">
      <span>Sebagian data pelanggan atau transaksi belum dapat dimuat.</span><button onClick={() => void reload()} className="rounded-lg border border-amber-300 px-3 py-1 font-semibold">Coba lagi</button>
    </div>}
    {children}
  </AppContext.Provider>;
}
export function useApp() { const context = useContext(AppContext); if (!context) throw new Error('AppProvider required'); return context; }


