import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/app-state';
import { Header } from '@/components/header';
export const metadata: Metadata = { title: 'Pals Coffemate | Point of Sale', description: 'Aplikasi kasir dan registrasi pelanggan Pals Coffemate' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><AppProvider><Header/>{children}</AppProvider></body></html>;
}
