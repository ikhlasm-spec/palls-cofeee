'use client';
import { useState, useRef } from 'react';
import Link from 'next/link';
import { Coffee, Snowflake, Minus, Plus, Search, UserRound, Check, Banknote, QrCode, ArrowLeftRight, Printer, ReceiptText } from 'lucide-react';
import { Button, cn } from './ui/button';
import { DialogRoot, DialogContent } from './ui/dialog';
import { useApp, type Method, type Transaction } from './app-state';
import { type Drink, type CartItem, type Temperature, rupiah, unitPrice } from './menu-data';
import { CoffeeArt } from './coffee-art';
import { Brand } from './header';
import { useCustomerSearch } from './use-customer-search';

export const inputClass = 'h-11 w-full rounded-xl border border-[#dce5df] bg-white px-3.5 text-sm text-[#17251e] outline-none placeholder:text-[#89978e] focus:border-[#095d40] focus:ring-2 focus:ring-[#095d40]/15';
export function Stepper({ value, onMinus, onPlus, min = 1 }: { value: number; onMinus: () => void; onPlus: () => void; min?: number }) {
  return <div className="inline-flex items-center gap-3 rounded-xl border border-[#dce5df] bg-white p-1">
    <button type="button" aria-label="Kurangi jumlah" disabled={value <= min} onClick={onMinus} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#095d40] hover:bg-[#e4f1ea] disabled:opacity-35"><Minus size={16}/></button>
    <span className="min-w-4 text-center text-sm font-bold">{value}</span>
    <button type="button" aria-label="Tambah jumlah" onClick={onPlus} className="flex h-8 w-8 items-center justify-center rounded-lg text-[#095d40] hover:bg-[#e4f1ea]"><Plus size={16}/></button>
  </div>;
}
export function MenuDialog({ drink, editing, onClose }: { drink: Drink; editing?: { item: CartItem; index: number }; onClose: () => void }) {
  const { addItem, drinks, extraShotPrice } = useApp();
  const [temperature, setTemperature] = useState<Temperature>(editing?.item.temperature ?? drink.temperatures[0]);
  const [size, setSize] = useState<240 | 500 | null>(editing?.item.size ?? (drink.id === 'espresso' ? null : 240));
  const [shots, setShots] = useState(editing?.item.shots ?? 0);
  const [quantity, setQuantity] = useState(editing?.item.quantity ?? 1);
  const item: CartItem = { drinkId: drink.id, temperature, size, shots, quantity };
  const choice = (selected: boolean) => cn('rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors', selected ? 'border-[#095d40] bg-[#e4f1ea] text-[#095d40]' : 'border-[#dce5df] bg-white text-[#52645a] hover:bg-[#f7f9f7]');
  return <DialogRoot open onOpenChange={open => !open && onClose()}><DialogContent title={editing ? 'Edit ' + drink.name : drink.name} description="Atur pilihan minuman sebelum menambahkan ke pesanan.">
    <div className="mb-5 h-32 overflow-hidden rounded-xl"><CoffeeArt drink={drink}/></div>
    <div className="space-y-5">
      <div><div className="mb-2 text-sm font-bold">Suhu</div><div className="flex gap-2">{drink.temperatures.map(t => <button key={t} className={choice(temperature === t)} onClick={() => setTemperature(t)}>{t}</button>)}</div></div>
      <div><div className="mb-2 text-sm font-bold">Ukuran cup</div>{drink.largePrice ? <div className="flex gap-2">{([240,500] as const).map(s => <button key={s} className={choice(size === s)} onClick={() => setSize(s)}>{s === 240 ? 'Small' : 'Large'} · {s} ml</button>)}</div> : <div className="text-sm text-[#64746b]">{size ? 'Small · 240 ml' : 'Sesuai resep'}</div>}</div>
      {drink.shots && <div><div className="mb-2 text-sm font-bold">Extra espresso shot <span className="font-normal text-[#64746b]">· {rupiah(extraShotPrice)} / shot</span></div><div className="flex gap-2">{[0,1,2,3].map(n => <button key={n} className={choice(shots === n)} onClick={() => setShots(n)}>{n}</button>)}</div></div>}
      <div className="flex items-center justify-between"><span className="text-sm font-bold">Jumlah</span><Stepper value={quantity} onMinus={() => setQuantity(q => Math.max(1,q-1))} onPlus={() => setQuantity(q => q+1)}/></div>
      <div className="flex items-center justify-between border-t border-[#dce5df] pt-4"><span className="text-sm text-[#64746b]">Total</span><span className="text-xl font-extrabold">{rupiah(unitPrice(item, drinks, extraShotPrice)*quantity)}</span></div>
      <Button className="w-full" onClick={() => { addItem(item, editing?.index); onClose(); }}>{editing ? 'Simpan perubahan' : 'Tambahkan ke pesanan'}</Button>
    </div>
  </DialogContent></DialogRoot>;
}
export function CustomerDialog({ onClose }: { onClose: () => void }) {
  const { customers, selectCustomer } = useApp();
  const [query, setQuery] = useState('');
  const { results, loading, error } = useCustomerSearch(query, customers);
  return <DialogRoot open onOpenChange={open => !open && onClose()}><DialogContent title="Cari customer" description="Pilih pelanggan untuk pesanan ini.">
    <div className="relative"><Search size={18} className="absolute left-3.5 top-3 text-[#64746b]"/><input autoFocus className={inputClass+' pl-10'} placeholder="Nama atau nomor handphone" value={query} onChange={e => setQuery(e.target.value)}/></div>
    <div className="my-4 max-h-64 space-y-2 overflow-y-auto">{error ? <p role="alert" className="text-sm text-red-700">{error}</p> : loading ? <p className="py-6 text-center text-sm text-[#64746b]">Mencari customer...</p> : results.length ? results.map(c => <button key={c.id} className="flex w-full items-center gap-3 rounded-xl border border-[#dce5df] p-3 text-left hover:bg-[#f0f6f1]" onClick={() => { selectCustomer(c); onClose(); }}><span className="rounded-full bg-[#e4f1ea] p-2 text-[#095d40]"><UserRound size={18}/></span><span><b className="text-sm">{c.nickname}</b><span className="block text-xs text-[#64746b]">{c.name} · {c.phone}</span></span></button>) : <p className="py-6 text-center text-sm text-[#64746b]">Customer belum ditemukan.</p>}</div>
    <Button asChild variant="outline" className="w-full"><Link href="/registration">Daftarkan customer</Link></Button>
  </DialogContent></DialogRoot>;
}
export function Receipt({ transaction }: { transaction: Transaction }) {
  const { drinks } = useApp();
  return <div id="print-receipt" className="rounded-xl border border-dashed border-[#c6d5ca] bg-[#f9fbf8] p-5 text-sm">
    <div className="mb-4 flex justify-center"><Brand compact/></div>
    <div className="space-y-1 text-center text-xs text-[#64746b]"><div>{transaction.number}</div><div>{new Date(transaction.date).toLocaleString('id-ID')}</div>{transaction.customer && <div>Customer: {transaction.customer.nickname}</div>}</div>
    <div className="my-4 space-y-3 border-y border-dashed border-[#c6d5ca] py-4">{transaction.items.map((item,i) => <div key={i} className="flex justify-between gap-3"><div><b>{item.name ?? drinks.find(d => d.id === item.drinkId)?.name ?? item.drinkId}</b><div className="text-xs text-[#64746b]">{item.quantity} × {item.temperature} · {item.size ? item.size+' ml' : 'Sesuai resep'}{item.shots ? ' · +'+item.shots+' shot' : ''}</div></div><span>{item.unitPrice === undefined ? '—' : rupiah(item.unitPrice*item.quantity)}</span></div>)}</div>
    <div className="flex justify-between text-base font-bold"><span>Total</span><span>{rupiah(transaction.total)}</span></div>
    <div className="mt-2 flex justify-between text-xs text-[#64746b]"><span>Pembayaran</span><span>{transaction.method}</span></div>
    {transaction.change !== null && <div className="mt-1 flex justify-between text-xs text-[#64746b]"><span>Kembalian</span><span>{rupiah(transaction.change)}</span></div>}
    <p className="mt-5 text-center text-xs text-[#64746b]">Terima kasih!</p>
  </div>;
}
export function ReceiptDialog({ transaction, onClose }: { transaction: Transaction; onClose: () => void }) {
  return <DialogRoot open onOpenChange={open => !open && onClose()}><DialogContent title="Struk transaksi" description="Detail pembayaran tersimpan.">
    <Receipt transaction={transaction}/><Button className="mt-4 w-full" onClick={() => window.print()}><Printer size={17}/> Cetak struk</Button>
  </DialogContent></DialogRoot>;
}
export function PaymentDialog({ onClose, onComplete }: { onClose: () => void; onComplete: (t: Transaction) => void }) {
  const { total, complete } = useApp();
  const [method, setMethod] = useState<Method>('Cash');
  const [amount, setAmount] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const requestId = useRef('');
  const received = Number(amount);
  const methods = [{name:'Cash' as const, icon:Banknote}, {name:'QRIS' as const, icon:QrCode}, {name:'Transfer' as const, icon:ArrowLeftRight}];
  return <DialogRoot open onOpenChange={open => !open && onClose()}><DialogContent title="Pembayaran" description="Pilih metode dan konfirmasi pembayaran.">
    <div className="mb-5 rounded-xl bg-[#e4f1ea] p-4"><div className="text-xs font-semibold text-[#526b5c]">Total pembayaran</div><div className="mt-1 text-3xl font-extrabold text-[#095d40]">{rupiah(total)}</div></div>
    <div className="mb-5 grid grid-cols-3 gap-2">{methods.map(({name,icon:Icon}) => <button key={name} onClick={() => setMethod(name)} className={cn('flex flex-col items-center gap-2 rounded-xl border p-3 text-sm font-semibold', method === name ? 'border-[#095d40] bg-[#e4f1ea] text-[#095d40]' : 'border-[#dce5df] text-[#64746b]')}><Icon size={20}/>{name}</button>)}</div>
    {method === 'Cash' ? <div className="mb-5"><label className="mb-2 block text-sm font-bold" htmlFor="received">Uang diterima</label><input id="received" className={inputClass} inputMode="numeric" type="number" min={0} placeholder="Masukkan nominal" value={amount} onChange={e => setAmount(e.target.value)}/>
      <div className="mt-2 flex flex-wrap gap-2">{[total, 50000, 100000].filter((v,i,a) => v >= total && a.indexOf(v) === i).map(v => <Button key={v} variant="outline" size="sm" onClick={() => setAmount(String(v))}>{rupiah(v)}</Button>)}</div>
      <div className="mt-4 flex justify-between text-sm"><span className="text-[#64746b]">Kembalian</span><b>{rupiah(Math.max(0, received-total))}</b></div>
      {amount && received < total ? <p className="mt-2 text-xs text-red-700">Nominal pembayaran masih kurang.</p> : null}
    </div> : <p className="mb-5 text-sm text-[#64746b]">Pastikan pembayaran {method} telah diterima sebelum mengonfirmasi.</p>}
    {error && <p role="alert" className="mb-3 text-sm text-red-700">{error}</p>}
    <Button className="w-full" disabled={busy || (method === 'Cash' && (!amount || received < total || !Number.isSafeInteger(received)))} onClick={async () => {
      if (busy) return;
      setBusy(true); setError('');
      if (!requestId.current) requestId.current = crypto.randomUUID();
      try {
        const t = await complete(method, method === 'Cash' ? received : null, requestId.current);
        if (t) onComplete(t); else setBusy(false);
      } catch (e) { setError(e instanceof Error ? e.message : 'Transaksi gagal. Coba kembali.'); setBusy(false); }
    }}><Check size={17}/> {busy ? 'Menyimpan...' : 'Konfirmasi pembayaran'}</Button>
  </DialogContent></DialogRoot>;
}



