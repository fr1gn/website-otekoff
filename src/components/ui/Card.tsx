import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
  hoverable?: boolean;
}

export function Card({ children, className = '', highlighted = false, hoverable = false }: CardProps) {
  const baseStyles = 'bg-white rounded-2xl p-6 transition-all duration-300';
  const shadowStyles = highlighted
    ? 'shadow-[var(--shadow-card)] ring-2 ring-secondary-400'
    : 'shadow-[var(--shadow-soft)]';
  const hoverStyles = hoverable ? 'hover:shadow-[var(--shadow-card)] hover:-translate-y-1' : '';

  return (
    <div className={`${baseStyles} ${shadowStyles} ${hoverStyles} ${className}`}>
      {children}
    </div>
  );
}
