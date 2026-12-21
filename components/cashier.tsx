'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Coffee, Droplets, CupSoda, Search, Plus, History, ReceiptText, UserRoundPlus, UserRound, Snowflake, Flame, Trash2, Pencil, CreditCard, ChevronRight } from 'lucide-react';
import { Button, cn } from './ui/button';
import { type Category, type Drink, type CartItem, rupiah, unitPrice, itemKey } from './menu-data';
import { useApp, type Transaction } from './app-state';
import { CoffeeArt, EmptyOrderArt } from './coffee-art';
import { CustomerDialog, MenuDialog, PaymentDialog, ReceiptDialog, Stepper } from './flows';

const categoryIcons = { 'Milkhy Ways':CupSoda, 'Manual Brew':Droplets, 'Black Coffee':Coffee };
export function Cashier() {
  const [category, setCategory] = useState<Category>('Milkhy Ways');
  const [search, setSearch] = useState('');
  const [selection, setSelection] = useState<{ drink: Drink; editing?: { item: CartItem; index: number } } | null>(null);
  const [customerOpen, setCustomerOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [receipt, setReceipt] = useState<Transaction | null>(null);
  const { categories, extraShotPrice, drinks, cart, customer, total, apiStatus, changeQuantity, removeItem, selectCustomer, transactions } = useApp();
  const selectedCategory = categories.includes(category) ? category : categories[0];
  const visible = drinks.filter(d => search.trim() ? d.name.toLowerCase().includes(search.toLowerCase().trim()) : d.category === selectedCategory);
  const count = cart.reduce((n, i) => n+i.quantity, 0);
  return <main className="mx-auto max-w-[1600px] px-5 pb-12 pt-8 md:px-9 xl:px-12">
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div><div className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#527761]"><span className="h-1.5 w-5 rounded-full bg-[#16804a]"/> Point of sale</div>
        <h1 className="text-[34px] font-extrabold leading-tight tracking-[-0.055em] text-[#173529] md:text-[40px]">Cashier</h1>
        <p className="mt-1 text-sm text-[#64746b] md:text-base">Pilih menu dan kelola pesanan pelanggan.</p>
      </div>
      <Button asChild variant="outline" className="shadow-sm"><Link href="/history"><History size={18}/> Riwayat transaksi</Link></Button>
    </div>
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_380px] 2xl:gap-8">
      <section className="min-w-0" aria-label="Katalog menu">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5"><h2 className="text-[22px] font-bold tracking-[-0.045em]">Katalog menu</h2><span className="rounded-full bg-[#e4f1ea] px-2.5 py-1 text-xs font-semibold text-[#095d40]">{visible.length} menu</span></div>
          <div className="relative w-full sm:w-[218px]"><Search size={17} className="absolute left-3.5 top-3 text-[#64746b]"/><input aria-label="Cari menu" placeholder="Cari menu..." value={search} onChange={e => setSearch(e.target.value)} className="h-11 w-full rounded-xl border border-[#dce5df] bg-white pl-10 pr-3 text-sm outline-none placeholder:text-[#849289] focus:border-[#095d40]"/></div>
        </div>
        <div className="mb-5 flex flex-wrap gap-2" aria-label="Kategori menu">{categories.map(c => {
          const Icon = categoryIcons[c];
          return <button key={c} onClick={() => { setCategory(c); setSearch(''); }} aria-pressed={selectedCategory === c && !search} className={cn('flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition-colors', selectedCategory === c && !search ? 'border-[#095d40] bg-[#095d40] text-white shadow-sm' : 'border-[#dce5df] bg-white text-[#52645a] hover:border-[#a7bcae] hover:bg-[#eff5f0]')}><Icon size={17}/>{c}</button>;
        })}</div>
        {visible.length ? <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3">
          {visible.map(d => <button key={d.id} onClick={() => setSelection({ drink:d })} className="group overflow-hidden rounded-2xl border border-[#dce5df] bg-white text-left shadow-[0_2px_5px_rgba(23,53,41,0.035)] transition duration-200 hover:-translate-y-0.5 hover:border-[#9bb7a3] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#095d40]">
            <div className="relative h-[156px] overflow-hidden sm:h-[170px] xl:h-[165px] 2xl:h-[185px]">
              <div className="h-full w-full transition-transform duration-300 group-hover:scale-105"><CoffeeArt drink={d}/></div>
              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-white/60 bg-white/80 px-2.5 py-1 text-[11px] font-bold text-[#42594a] backdrop-blur-sm">
                {d.temperatures.length === 2 ? <><Flame size={12}/> / <Snowflake size={12}/> Hot / Iced</> : d.temperatures[0] === 'Iced' ? <><Snowflake size={12}/> Iced</> : <><Flame size={12}/> Hot</>}
              </span>
            </div>
            <div className="px-4 pb-4 pt-3.5">
              <h3 className="text-[18px] font-bold tracking-[-0.035em] text-[#17251e]">{d.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-[#64746b]">{d.id === 'espresso' ? 'Sesuai resep' : d.largePrice ? 'Small / Large · 240 / 500 ml' : 'Small · 240 ml'}</p>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#edf1ed] pt-3">
                <div><span className="text-[17px] font-extrabold tracking-[-0.035em] text-[#095d40]">{rupiah(d.price)}</span>{d.largePrice && <span className="ml-1 text-[11px] text-[#64746b]">mulai</span>}</div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e4f1ea] text-[#095d40] transition-colors group-hover:bg-[#095d40] group-hover:text-white"><Plus size={20} strokeWidth={2.5}/></span>
              </div>
            </div>
          </button>)}
        </div> : <div className="rounded-2xl border border-dashed border-[#cbd9ce] bg-white p-12 text-center text-sm text-[#64746b]">{apiStatus === 'loading' ? 'Memuat menu...' : apiStatus === 'error' ? 'Menu belum dapat dimuat.' : 'Menu tidak ditemukan. Coba kata kunci lain.'}</div>}
      </section>
      <aside className="overflow-hidden rounded-[20px] border border-[#dce5df] bg-white shadow-[0_4px_16px_rgba(23,53,41,0.055)]">
        <div className="relative overflow-hidden bg-[#095d40] px-5 py-5 text-white">
          <svg className="pointer-events-none absolute -right-10 -top-8 h-32 w-44 opacity-15" viewBox="0 0 180 130" fill="none" aria-hidden="true"><path d="M0 75 Q45 10 90 64 T190 38 M0 88 Q45 23 90 77 T190 51 M0 101 Q45 36 90 90 T190 64 M0 114 Q45 49 90 103 T190 77" stroke="white" strokeWidth="2"/></svg>
          <div className="relative flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><ReceiptText size={21}/></div>
            <div><h2 className="text-lg font-bold tracking-[-0.035em]">Pesanan saat ini</h2><p className="text-xs text-white/75">Order #{String(transactions.length+1).padStart(3,'0')}</p></div>
          </div>
        </div>
        <div className="p-5">
          <div className="mb-4 flex items-center justify-between"><span className="text-sm font-bold">Customer</span><span className="text-xs text-[#64746b]">Opsional</span></div>
          {customer ? <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#dce5df] bg-[#f4f8f4] p-3"><UserRound size={18} className="text-[#095d40]"/><span className="flex-1 text-sm font-semibold">{customer.nickname}</span><button onClick={() => selectCustomer(null)} className="text-xs text-[#64746b] underline">Hapus</button></div> :
            <Button variant="outline" className="mb-4 w-full justify-start border-dashed text-[#095d40]" onClick={() => setCustomerOpen(true)}><UserRoundPlus size={18}/> Cari customer <ChevronRight size={16} className="ml-auto"/></Button>}
          <div className="border-t border-[#e5ece6] pt-4">
            <div className="flex items-center justify-between"><span className="text-sm font-bold">Item pesanan</span><span className="rounded-full bg-[#f0f4f0] px-2.5 py-1 text-xs font-semibold text-[#64746b]">{count} item</span></div>
            {cart.length ? <div className="mt-3 max-h-[420px] space-y-3 overflow-y-auto">{cart.map((item,i) => {
              const d = drinks.find(x => x.id === item.drinkId)!;
              return <div key={itemKey(item)} className="rounded-xl border border-[#dce5df] p-3">
                <div className="flex items-start justify-between gap-2"><div><div className="font-bold">{d.name}</div><div className="mt-1 text-xs text-[#64746b]">{item.temperature} · {item.size ? item.size+' ml' : 'Sesuai resep'}{item.shots ? ' · +'+item.shots+' shot' : ''}</div></div>
                  <div className="flex"><button aria-label={'Edit '+d.name} onClick={() => setSelection({ drink:d, editing:{ item, index:i } })} className="rounded-lg p-1.5 text-[#64746b] hover:bg-[#e4f1ea]"><Pencil size={15}/></button><button aria-label={'Hapus '+d.name} onClick={() => removeItem(i)} className="rounded-lg p-1.5 text-[#a64a43] hover:bg-red-50"><Trash2 size={15}/></button></div></div>
                <div className="mt-3 flex items-center justify-between gap-2"><Stepper value={item.quantity} onMinus={() => changeQuantity(i,-1)} onPlus={() => changeQuantity(i,1)}/><span className="text-sm font-bold text-[#095d40]">{rupiah(unitPrice(item, drinks, extraShotPrice)*item.quantity)}</span></div>
              </div>;
            })}</div> : <div className="flex min-h-[205px] flex-col items-center justify-center py-3 text-center"><EmptyOrderArt/><p className="mt-1 text-sm font-bold text-[#405648]">Belum ada pesanan</p><p className="mt-1 max-w-[230px] text-xs leading-relaxed text-[#64746b]">Pilih menu di katalog untuk menambahkan item.</p></div>}
          </div>
          <div className="border-t border-[#dce5df] pt-4">
            <div className="mb-1 flex justify-between text-sm text-[#64746b]"><span>Subtotal</span><span>{rupiah(total)}</span></div>
            <div className="mb-4 mt-3 flex items-center justify-between"><span className="font-bold">Total</span><span className="text-[26px] font-extrabold tracking-[-0.05em] text-[#173b2c]">{rupiah(total)}</span></div>
            <Button className="h-12 w-full text-base" disabled={!cart.length || apiStatus !== 'ready'} onClick={() => setPaymentOpen(true)}><CreditCard size={19}/> Bayar sekarang</Button>
          </div>
        </div>
      </aside>
    </div>
    {selection && <MenuDialog key={selection.drink.id+'-'+(selection.editing?.index ?? 'new')} {...selection} onClose={() => setSelection(null)}/>}
    {customerOpen && <CustomerDialog onClose={() => setCustomerOpen(false)}/>}
    {paymentOpen && <PaymentDialog onClose={() => setPaymentOpen(false)} onComplete={t => { setPaymentOpen(false); setReceipt(t); }}/>}
    {receipt && <ReceiptDialog transaction={receipt} onClose={() => setReceipt(null)}/>}
  </main>;
}



