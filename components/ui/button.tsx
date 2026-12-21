import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
const buttonVariants = cva('inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#095D40] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-45', {
  variants: { variant: { default: 'bg-[#095D40] text-white hover:bg-[#06452F]', outline: 'border border-[#dce5df] bg-white text-[#24382e] hover:bg-[#f0f5f1]', ghost: 'text-[#53675c] hover:bg-[#e4f1ea]', destructive: 'bg-red-50 text-red-700 hover:bg-red-100' }, size: { default: 'h-11 px-4 text-sm', sm: 'h-9 px-3 text-sm', icon: 'h-10 w-10' } },
  defaultVariants: { variant: 'default', size: 'default' }
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
});
Button.displayName = 'Button';
