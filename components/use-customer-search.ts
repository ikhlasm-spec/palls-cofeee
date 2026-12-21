'use client';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api/client';
import { normalizePhone, type Customer } from '@/lib/types';
export function useCustomerSearch(query: string, customers: Customer[]) {
  const [matches, setMatches] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    const term = query.trim();
    if (!term) { setLoading(false); setError(''); return; }
    const controller = new AbortController();
    setLoading(true); setError('');
    const timer = window.setTimeout(() => {
      const search = /^[+\d\s()-]+$/.test(term) ? normalizePhone(term) : term;
      api.customers.list(search, controller.signal).then(data => {
        if (!controller.signal.aborted) { setMatches(data); setLoading(false); }
      }).catch(error => {
        if (!controller.signal.aborted) { setError(error instanceof Error ? error.message : 'Pencarian gagal.'); setLoading(false); }
      });
    }, 250);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [query]);
  return { results:query.trim() ? matches : customers, loading:!!query.trim() && loading, error:query.trim() ? error : '' };
}
