import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
}

const variantStyles = {
  primary: 'bg-secondary-100 text-secondary-700',
  secondary: 'bg-slate-100 text-slate-700',
  accent: 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white shadow-[0_6px_16px_rgba(12,140,233,0.25)]',
};

export function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
