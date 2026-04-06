import { useState, useEffect, useMemo } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return prefersReducedMotion;
}

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

// Optimized animation settings for different devices
export function useOptimizedAnimation() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return useMemo(() => {
    // No animations if user prefers reduced motion
    if (prefersReducedMotion) {
      return {
        shouldAnimate: false,
        duration: 0,
        stagger: 0,
        ease: [0, 0, 1, 1] as const,
      };
    }

    // Faster, simpler animations on mobile
    if (isMobile) {
      return {
        shouldAnimate: true,
        duration: 0.35,
        stagger: 0.06,
        ease: [0.25, 0.1, 0.25, 1] as const,
      };
    }

    // Full animations on desktop
    return {
      shouldAnimate: true,
      duration: 0.5,
      stagger: 0.1,
      ease: [0.25, 0.1, 0.25, 1] as const,
    };
  }, [prefersReducedMotion, isMobile]);
}
