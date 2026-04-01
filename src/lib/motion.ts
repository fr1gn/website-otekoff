import type { Variants, Transition } from 'framer-motion';

// ============================================
// Motion System for OtekOFF.NET
// Premium, smooth, performance-optimized
// ============================================

// Cubic-bezier easing for premium feel
const premiumEase: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

// Default transitions
export const smoothTransition: Transition = {
  type: 'tween',
  ease: premiumEase,
  duration: 0.5,
};

export const quickTransition: Transition = {
  type: 'tween',
  ease: premiumEase,
  duration: 0.3,
};

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 30,
};

// ============================================
// Fade variants
// ============================================

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: smoothTransition,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothTransition,
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothTransition,
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothTransition,
  },
};

// ============================================
// Scale variants
// ============================================

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: smoothTransition,
  },
};

// ============================================
// Stagger containers
// ============================================

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

// ============================================
// Item variants (for use with stagger)
// ============================================

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: quickTransition,
  },
};

export const staggerItemScale: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: quickTransition,
  },
};

// ============================================
// Hover variants
// ============================================

export const hoverLift = {
  y: -4,
  transition: { type: 'tween' as const, ease: premiumEase, duration: 0.3 },
};

export const hoverScale = {
  scale: 1.02,
  transition: { type: 'tween' as const, ease: premiumEase, duration: 0.3 },
};

export const hoverScaleSmall = {
  scale: 1.01,
  transition: { type: 'tween' as const, ease: premiumEase, duration: 0.3 },
};

export const tapScale = {
  scale: 0.98,
  transition: { duration: 0.1 },
};

// ============================================
// Button hover effects
// ============================================

export const buttonHover = {
  scale: 1.02,
  y: -2,
  transition: { duration: 0.2, ease: 'easeOut' as const },
};

export const buttonTap = {
  scale: 0.97,
  y: 0,
  transition: { duration: 0.1 },
};

// ============================================
// Card hover effects
// ============================================

export const cardHover = {
  y: -4,
  transition: { type: 'tween' as const, ease: premiumEase, duration: 0.3 },
};

// ============================================
// Header animation
// ============================================

export const headerVariants: Variants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: premiumEase,
    },
  },
};

// ============================================
// Hero section variants
// ============================================

export const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: premiumEase,
    },
  },
};

// ============================================
// Accordion animation
// ============================================

export const accordionContent: Variants = {
  hidden: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.25 },
      opacity: { duration: 0.15 },
    },
  },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.3 },
      opacity: { duration: 0.25, delay: 0.1 },
    },
  },
};

// ============================================
// Viewport settings for scroll animations
// ============================================

export const viewportSettings = {
  once: true,
  amount: 0.2 as const,
  margin: '-50px' as const,
};

export const viewportSettingsMobile = {
  once: true,
  amount: 0.1 as const,
  margin: '-30px' as const,
};
