'use client';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from './button';
export const DialogRoot = Dialog.Root;
export function DialogContent({ children, title, description, className }: { children: React.ReactNode; title: string; description?: string; className?: string }) {
  return <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-40 bg-[#14251d]/45 backdrop-blur-[2px]" /><Dialog.Content className={cn('fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[#dce5df] bg-white p-6 shadow-2xl focus:outline-none', className)} aria-describedby={description ? undefined : undefined}>
    <div className="mb-5 flex items-start justify-between gap-3"><div><Dialog.Title className="text-xl font-bold text-[#17251e]">{title}</Dialog.Title>{description && <Dialog.Description className="mt-1 text-sm text-[#64746b]">{description}</Dialog.Description>}</div><Dialog.Close className="rounded-lg p-2 text-[#64746b] hover:bg-[#e4f1ea]" aria-label="Tutup"><X size={19}/></Dialog.Close></div>{children}
  </Dialog.Content></Dialog.Portal>;
}
