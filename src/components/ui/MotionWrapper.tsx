import type { ReactNode } from 'react';
import type { Variants, HTMLMotionProps } from 'framer-motion';
import { motion } from 'framer-motion';
import { useOptimizedAnimation } from '../../hooks/useReducedMotion';
import {
  fadeUp,
  fadeIn,
  scaleIn,
  staggerContainer,
  staggerItem,
  viewportSettings,
} from '../../lib/motion';

interface MotionWrapperProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  variant?: 'fadeUp' | 'fadeIn' | 'scaleIn';
  delay?: number;
  className?: string;
}

const variantMap: Record<string, Variants> = {
  fadeUp,
  fadeIn,
  scaleIn,
};

export function MotionWrapper({
  children,
  variant = 'fadeUp',
  delay = 0,
  className = '',
  ...props
}: MotionWrapperProps) {
  const { duration, ease } = useOptimizedAnimation();

  const selectedVariant = variantMap[variant];
  const variantsWithDelay: Variants = {
    hidden: selectedVariant.hidden,
    visible: {
      ...selectedVariant.visible,
      transition: {
        ...(typeof selectedVariant.visible === 'object' && 'transition' in selectedVariant.visible
          ? selectedVariant.visible.transition
          : {}),
        duration,
        ease,
        delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      variants={variantsWithDelay}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function StaggerContainer({ children, className = '', delay = 0 }: StaggerContainerProps) {
  const { stagger } = useOptimizedAnimation();

  const containerWithDelay: Variants = {
    hidden: staggerContainer.hidden,
    visible: {
      ...staggerContainer.visible,
      transition: {
        ...(typeof staggerContainer.visible === 'object' && 'transition' in staggerContainer.visible
          ? staggerContainer.visible.transition
          : {}),
        staggerChildren: stagger,
        delayChildren: delay + 0.1,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportSettings}
      variants={containerWithDelay}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  return (
    <motion.div variants={staggerItem} className={className}>
      {children}
    </motion.div>
  );
}
