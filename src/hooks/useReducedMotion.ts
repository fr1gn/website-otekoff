import { useState, useEffect, useMemo } from 'react';

// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined';

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    isBrowser ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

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
  const [isMobile, setIsMobile] = useState(() =>
    isBrowser ? window.innerWidth < 768 : false
  );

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
// Always returns shouldAnimate: true — even with prefers-reduced-motion,
// we show lightweight fade animations instead of killing them entirely.
// This fixes the common iOS issue where "Reduce Motion" is enabled
// and users see zero animations.
export function useOptimizedAnimation() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return useMemo(() => {
    // Reduced motion: subtle fade-only, no transforms
    if (prefersReducedMotion) {
      return {
        shouldAnimate: true,
        duration: 0.25,
        stagger: 0,
        ease: [0.25, 0.1, 0.25, 1] as const,
      };
    }

    // Mobile: fast, lightweight animations
    if (isMobile) {
      return {
        shouldAnimate: true,
        duration: 0.3,
        stagger: 0.04,
        ease: [0.25, 0.1, 0.25, 1] as const,
      };
    }

    // Desktop: full animations
    return {
      shouldAnimate: true,
      duration: 0.5,
      stagger: 0.1,
      ease: [0.25, 0.1, 0.25, 1] as const,
    };
  }, [prefersReducedMotion, isMobile]);
}
