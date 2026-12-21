'use client';
import { useState, type FormEvent } from 'react';
import { UserRoundPlus, UsersRound, Search, CheckCircle2, RotateCcw } from 'lucide-react';
import { useApp, normalizePhone, type Customer } from '@/components/app-state';
import { Button } from '@/components/ui/button';
import { inputClass } from '@/components/flows';
import { useCustomerSearch } from '@/components/use-customer-search';
const empty = { name:'', nickname:'', phone:'', birthday:'' };
export default function Registration() {
  const { customers, saveCustomer, apiStatus } = useApp();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');
  const [duplicate, setDuplicate] = useState<Customer | null>(null);
  const today = new Date();
  const maxDate = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
  const update = (key: keyof typeof empty, value: string) => { setForm(f => ({...f, [key]:value})); setError(''); setSuccess(false); setDuplicate(null); };
  const submit = async (e: FormEvent) => {
    e.preventDefault(); setError(''); setSuccess(false); setDuplicate(null);
    const name = form.name.trim(), nickname = form.nickname.trim(), phone = normalizePhone(form.phone);
    if (!name || !nickname || !form.phone.trim() || !form.birthday) { setError('Lengkapi semua kolom yang wajib diisi.'); return; }
    if (!/^628[0-9]{8,11}$/.test(phone)) { setError('Nomor handphone tidak valid. Gunakan nomor Indonesia dengan awalan 08 atau +62.'); return; }
    if (form.birthday > maxDate) { setError('Tanggal lahir tidak boleh melebihi hari ini.'); return; }
    const existing = customers.find(c => normalizePhone(c.phone) === phone);
    if (existing) { setError('Nomor handphone sudah terdaftar.'); setDuplicate(existing); return; }
    setBusy(true);
    try {
      if (!await saveCustomer({ id:crypto.randomUUID(), name, nickname, phone:'+'+phone, birthday:form.birthday })) { setError('Nomor handphone sudah terdaftar.'); return; }
      setForm(empty); setSuccess(true);
    } catch (e) { setError(e instanceof Error ? e.message : 'Customer belum dapat disimpan.'); }
    finally { setBusy(false); }
  };
  const { results, loading, error:searchError } = useCustomerSearch(search, customers);
  const fields = [{key:'name' as const, label:'Nama customer', placeholder:'Nama lengkap pelanggan', type:'text'}, {key:'nickname' as const, label:'Nama panggilan', placeholder:'Nama sehari-hari', type:'text'}, {key:'phone' as const, label:'No. handphone', placeholder:'08xxxxxxxxxx', type:'tel'}, {key:'birthday' as const, label:'Tanggal lahir', placeholder:'', type:'date'}];
  return <main className="mx-auto max-w-[1600px] px-5 pb-12 pt-8 md:px-9 xl:px-12">
    <div className="mb-8"><div className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#527761]">Point of sale</div><h1 className="text-[36px] font-extrabold tracking-[-0.055em] text-[#173529]">Registration</h1><p className="mt-1 text-sm text-[#64746b] md:text-base">Daftarkan dan cari data pelanggan Pals Coffemate.</p></div>
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <section className="rounded-2xl border border-[#dce5df] bg-white p-5 shadow-sm md:p-7">
        <div className="mb-6 flex items-center gap-3"><span className="rounded-xl bg-[#e4f1ea] p-2.5 text-[#095d40]"><UserRoundPlus size={21}/></span><div><h2 className="text-xl font-bold tracking-tight">Customer baru</h2><p className="text-sm text-[#64746b]">Lengkapi informasi pelanggan.</p></div></div>
        <form onSubmit={submit} className="space-y-4">
          {fields.map(f => <div key={f.key}><label htmlFor={f.key} className="mb-2 block text-sm font-semibold">{f.label} <span className="text-[#a64a43]">*</span></label><input id={f.key} type={f.type} max={f.type === 'date' ? maxDate : undefined} className={inputClass} placeholder={f.placeholder} value={form[f.key]} onChange={e => update(f.key,e.target.value)}/></div>)}
          <p className="text-xs leading-relaxed text-[#64746b]">Nomor handphone dan tanggal lahir digunakan untuk identifikasi pelanggan dan kebutuhan operasional.</p>
          {error && <div role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}{duplicate && <div className="mt-1 font-semibold">{duplicate.name} · {duplicate.nickname}</div>}</div>}
          {success && <div role="status" className="flex items-center gap-2 rounded-xl bg-[#e4f1ea] p-3 text-sm font-semibold text-[#095d40]"><CheckCircle2 size={17}/> Customer berhasil disimpan.</div>}
          <div className="flex justify-end gap-2 border-t border-[#dce5df] pt-4"><Button type="button" variant="outline" onClick={() => { setForm(empty); setError(''); setSuccess(false); setDuplicate(null); }}><RotateCcw size={16}/> Reset</Button><Button type="submit" disabled={busy || apiStatus !== 'ready'}>{busy ? 'Menyimpan...' : 'Simpan customer'}</Button></div>
        </form>
      </section>
      <section className="rounded-2xl border border-[#dce5df] bg-white p-5 shadow-sm md:p-7">
        <div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-[#e4f1ea] p-2.5 text-[#095d40]"><UsersRound size={21}/></span><div><h2 className="text-xl font-bold tracking-tight">Daftar customer</h2><p className="text-sm text-[#64746b]">{customers.length} customer terdaftar</p></div></div>
        <div className="relative"><Search size={17} className="absolute left-3.5 top-3 text-[#64746b]"/><input className={inputClass+' pl-10'} placeholder="Cari nama atau nomor" aria-label="Cari customer" value={search} onChange={e => setSearch(e.target.value)}/></div>
        <div className="mt-4 space-y-2">{searchError ? <p role="alert" className="text-sm text-red-700">{searchError}</p> : loading ? <p className="py-6 text-center text-sm text-[#64746b]">Mencari customer...</p> : results.length ? results.map(c => <div key={c.id} className="rounded-xl border border-[#dce5df] p-3"><div className="font-bold">{c.nickname}</div><div className="text-sm text-[#64746b]">{c.name} · {c.phone}</div></div>) : <p className="py-12 text-center text-sm text-[#64746b]">Belum ada customer yang ditemukan.</p>}</div>
      </section>
    </div>
  </main>;
}


