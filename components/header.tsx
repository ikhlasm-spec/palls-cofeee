'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ClipboardList, UserRoundPlus, Store } from 'lucide-react';
export function Brand({ compact = false }: { compact?: boolean }) {
  return <div className="flex items-center gap-3">
    <Image src="/pals-logo.png" alt="Logo Pals Coffemate" width={compact ? 96 : 56} height={compact ? 96 : 56} priority={!compact} className={compact ? 'h-24 w-24 rounded-lg object-contain' : 'h-14 w-14 shrink-0 rounded-xl object-contain shadow-sm'}/>
    {!compact && <div className="leading-tight"><div className="text-[19px] font-extrabold tracking-[-0.055em] text-[#173b2c]">Pals Coffemate</div><div className="mt-1 text-[10px] font-bold tracking-[0.19em] text-[#64746b]">POINT OF SALE</div></div>}
  </div>;
}
export function Header() {
  const path = usePathname();
  const links = [{ href:'/', label:'Cashier', icon:ClipboardList }, { href:'/registration', label:'Registration', icon:UserRoundPlus }];
  return <header className="border-b border-[#dce5df] bg-white">
    <div className="header-inner mx-auto flex min-h-[76px] max-w-[1600px] items-center gap-8 px-5 md:px-9 xl:px-12">
      <Link href="/" aria-label="Pals Coffemate, halaman kasir" className="shrink-0"><Brand/></Link>
      <div className="hidden h-9 w-px bg-[#dce5df] sm:block"/>
      <nav className="flex items-center gap-1.5" aria-label="Navigasi utama">
        {links.map(({href,label,icon:Icon}) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} className={'flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ' + (path === href || (href === '/' && path === '/history') ? 'bg-[#e4f1ea] text-[#095d40]' : 'text-[#64746b] hover:bg-[#f1f5f1] hover:text-[#095d40]')}><Icon size={17}/><span>{label}</span></Link>)}
      </nav>
      <div className="ml-auto hidden items-center gap-2.5 rounded-full border border-[#dce5df] bg-[#f7f9f7] px-3.5 py-2 text-xs font-semibold text-[#405548] md:flex"><Store size={15} className="text-[#095d40]"/><span>Outlet Utama</span><span className="h-2 w-2 rounded-full bg-[#16804a]"/></div>
    </div>
  </header>;
}
