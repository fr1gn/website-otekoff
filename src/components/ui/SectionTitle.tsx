import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children?: ReactNode;
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export function SectionTitle({
  title,
  subtitle,
  badge,
  children,
  centered = true,
  className = '',
  light = false,
}: SectionTitleProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeInUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-50px' },
          transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] as const },
        };

  const MotionSpan = prefersReducedMotion ? 'span' : motion.span;
  const MotionH2 = prefersReducedMotion ? 'h2' : motion.h2;
  const MotionP = prefersReducedMotion ? 'p' : motion.p;
  const MotionDiv = prefersReducedMotion ? 'div' : motion.div;

  const titleColor = light ? 'text-white' : 'text-warm-900';
  const subtitleColor = light ? 'text-white/70' : 'text-warm-500';
  const badgeBg = light ? 'bg-white/10 text-white/90' : 'bg-secondary-100 text-secondary-700';

  return (
    <div className={`${centered ? 'text-center' : ''} mb-12 md:mb-16 ${className}`}>
      {badge && (
        <MotionSpan
          {...fadeInUp(0)}
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4 ${badgeBg}`}
        >
          {badge}
        </MotionSpan>
      )}
      <MotionH2
        {...fadeInUp(0.1)}
        className={`heading-lg mb-4 ${titleColor}`}
      >
        {title}
      </MotionH2>
      {subtitle && (
        <MotionP
          {...fadeInUp(0.15)}
          className={`text-body-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${subtitleColor}`}
        >
          {subtitle}
        </MotionP>
      )}
      {children && <MotionDiv {...fadeInUp(0.2)}>{children}</MotionDiv>}
    </div>
  );
}
