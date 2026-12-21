import type { Category, CartItem, Drink } from '@/components/menu-data';
import type { Customer, Method, Transaction } from '@/lib/types';

type ErrorBody = { error?: string; customer?: Customer };
export class ApiError extends Error {
  constructor(message: string, public status: number, public details: ErrorBody = {}) {
    super(message);
    this.name = 'ApiError';
  }
}
async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch('/api' + path, { ...options, cache:'no-store' });
  } catch (error) {
    if (options.signal?.aborted) throw error;
    throw new ApiError('Tidak dapat terhubung ke server. Periksa koneksi dan coba kembali.', 0);
  }
  let data: unknown;
  try { data = await response.json(); }
  catch { throw new ApiError('Respons server tidak dapat dibaca. Coba kembali.', response.status); }
  if (!response.ok) {
    const details = data && typeof data === 'object' ? data as ErrorBody : {};
    throw new ApiError(details.error || 'Permintaan gagal. Coba kembali.', response.status, details);
  }
  return data as T;
}
function post<T>(path: string, body: unknown) {
  return request<T>(path, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(body) });
}
export type MenuResponse = { categories: Category[]; drinks: Drink[]; extraShotPrice: number };
export type TransactionInput = {
  requestId: string; items: CartItem[]; customerId: string | null; method: Method; received: number | null;
};
export const api = {
  menus: {
    list: (signal?: AbortSignal) => request<MenuResponse>('/menus', { signal }),
  },
  customers: {
    list: (query = '', signal?: AbortSignal) => {
      const params = new URLSearchParams();
      if (query.trim()) params.set('q', query.trim());
      return request<Customer[]>('/customers' + (params.size ? '?' + params.toString() : ''), { signal });
    },
    create: (customer: Omit<Customer, 'id'>) => post<Customer>('/customers', customer),
  },
  transactions: {
    list: (date = '', signal?: AbortSignal) => {
      const params = new URLSearchParams();
      if (date) params.set('date', date);
      return request<Transaction[]>('/transactions' + (params.size ? '?' + params.toString() : ''), { signal });
    },
    get: (id: string, signal?: AbortSignal) => request<Transaction>('/transactions/' + encodeURIComponent(id), { signal }),
    create: (transaction: TransactionInput) => post<Transaction>('/transactions', transaction),
  },
};
