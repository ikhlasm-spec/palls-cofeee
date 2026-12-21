'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, History, ReceiptText, CalendarDays } from 'lucide-react';
import { useApp, type Transaction } from '@/components/app-state';
import { rupiah } from '@/components/menu-data';
import { Button } from '@/components/ui/button';
import { ReceiptDialog, inputClass } from '@/components/flows';
export default function HistoryPage() {
  const { transactions } = useApp();
  const [date, setDate] = useState('');
  const [selected, setSelected] = useState<Transaction | null>(null);
  const localDate = (value: string) => { const d = new Date(value); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
  const filtered = transactions.filter(t => !date || localDate(t.date) === date);
  const today = localDate(new Date().toISOString());
  const daily = transactions.filter(t => localDate(t.date) === today).reduce((n,t) => n+t.total,0);
  return <main className="mx-auto max-w-[1600px] px-5 pb-12 pt-8 md:px-9 xl:px-12">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><div className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#527761]">Point of sale</div><h1 className="text-[36px] font-extrabold tracking-[-0.055em] text-[#173529]">Riwayat transaksi</h1><p className="mt-1 text-sm text-[#64746b] md:text-base">Lihat pembayaran dan cetak ulang struk.</p></div><Button asChild variant="outline"><Link href="/"><ArrowLeft size={17}/> Kembali ke Cashier</Link></Button></div>
    <div className="mb-6 rounded-2xl bg-[#095d40] p-5 text-white"><p className="text-sm text-white/75">Penjualan hari ini</p><p className="mt-1 text-3xl font-extrabold tracking-tight">{rupiah(daily)}</p></div>
    <section className="rounded-2xl border border-[#dce5df] bg-white p-5 shadow-sm md:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 text-xl font-bold"><History size={20} className="text-[#095d40]"/> Daftar transaksi</h2><div className="flex items-center gap-2"><CalendarDays size={17} className="text-[#64746b]"/><input aria-label="Filter tanggal" type="date" className={inputClass+' w-auto'} value={date} onChange={e => setDate(e.target.value)}/>{date && <Button variant="ghost" size="sm" onClick={() => setDate('')}>Semua</Button>}</div></div>
      {filtered.length ? <div className="divide-y divide-[#e3ebe4]">{filtered.map(t => <button key={t.id} onClick={() => setSelected(t)} className="flex w-full flex-wrap items-center gap-3 py-4 text-left hover:bg-[#f7f9f7]"><span className="rounded-xl bg-[#e4f1ea] p-2.5 text-[#095d40]"><ReceiptText size={20}/></span><span className="flex-1"><b>{t.number}</b><span className="block text-xs text-[#64746b]">{new Date(t.date).toLocaleString('id-ID')} · {t.method}{t.customer ? ' · '+t.customer.nickname : ''}</span></span><b className="text-[#095d40]">{rupiah(t.total)}</b><span className="text-sm font-semibold text-[#64746b]">Detail →</span></button>)}</div> : <div className="py-16 text-center text-sm text-[#64746b]">Belum ada transaksi untuk ditampilkan.</div>}
    </section>
    {selected && <ReceiptDialog transaction={selected} onClose={() => setSelected(null)}/>}
  </main>;
}
