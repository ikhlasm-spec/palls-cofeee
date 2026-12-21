import type { CartItem } from '@/components/menu-data';
export type Customer = { id: string; name: string; nickname: string; phone: string; birthday: string };
export type Method = 'Cash' | 'QRIS' | 'Transfer';
export type Transaction = { id: string; number: string; date: string; items: CartItem[]; customer: Customer | null; total: number; method: Method; received: number | null; change: number | null };
export function normalizePhone(phone: string) {
  const digits = phone.replace(/[^0-9]/g, '');
  return digits.startsWith('08') ? '62' + digits.slice(1) : digits;
}
