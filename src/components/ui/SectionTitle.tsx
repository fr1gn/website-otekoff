import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';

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
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();

  const fadeInUp = (delay: number) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: isMobile ? 8 : 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: isMobile ? '-30px' : '-40px' },
          transition: { duration, delay: isMobile ? delay * 0.5 : delay, ease },
        };

  const MotionSpan = !shouldAnimate ? 'span' : motion.span;
  const MotionH2 = !shouldAnimate ? 'h2' : motion.h2;
  const MotionP = !shouldAnimate ? 'p' : motion.p;
  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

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
