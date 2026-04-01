import type { ReactNode, MouseEventHandler } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'whatsapp' | 'instagram' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  href?: string;
  icon?: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-secondary-500 hover:bg-secondary-600 text-white shadow-[0_4px_14px_rgba(12,140,233,0.2)] hover:shadow-[0_6px_20px_rgba(12,140,233,0.25)]',
  secondary:
    'bg-secondary-100 hover:bg-secondary-200 text-secondary-700 hover:text-secondary-800',
  outline:
    'bg-transparent border-2 border-warm-200 text-warm-700 hover:border-secondary-400 hover:text-secondary-600 hover:bg-secondary-50',
  whatsapp:
    'bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_4px_14px_rgba(37,211,102,0.3)] hover:shadow-[0_8px_24px_rgba(37,211,102,0.35)]',
  instagram:
    'bg-gradient-to-r from-[#E1306C] via-[#F56040] to-[#FCAF45] hover:opacity-90 text-white shadow-[0_4px_14px_rgba(225,48,108,0.3)] hover:shadow-[0_8px_24px_rgba(225,48,108,0.35)]',
  ghost:
    'bg-transparent text-warm-600 hover:text-secondary-600 hover:bg-secondary-50',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[36px] rounded-lg gap-2',
  md: 'px-6 py-3 text-base min-h-[44px] rounded-xl gap-2.5',
  lg: 'px-8 py-4 text-lg min-h-[52px] rounded-xl gap-3',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  icon,
  className = '',
  onClick,
  disabled,
  type = 'button',
}: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer';
  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`;

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.15 },
      };

  if (href) {
    if (prefersReducedMotion) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedStyles}
        >
          {icon}
          {children}
        </a>
      );
    }

    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedStyles}
        {...motionProps}
      >
        {icon}
        {children}
      </motion.a>
    );
  }

  if (prefersReducedMotion) {
    return (
      <button
        className={combinedStyles}
        onClick={onClick}
        disabled={disabled}
        type={type}
      >
        {icon}
        {children}
      </button>
    );
  }

  return (
    <motion.button
      className={combinedStyles}
      onClick={onClick}
      disabled={disabled}
      type={type}
      {...motionProps}
    >
      {icon}
      {children}
    </motion.button>
  );
}
