import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  badge?: string;
  showButtons?: boolean;
  showProduct?: boolean;
}

export function Hero({
  title,
  subtitle,
  description,
  badge,
  showButtons = true,
  showProduct = true,
}: HeroProps) {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();

  // Simpler animations for mobile (smaller movement), full animations for desktop
  const fadeIn = (delay: number = 0) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration,
            delay,
            ease,
          },
        };

  const productAnimation = !shouldAnimate
    ? {}
    : {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        transition: {
          duration: isMobile ? 0.4 : 0.6,
          ease,
        },
      };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  return (
    <section className="hero-section relative pt-28 pb-12 md:pt-36 md:pb-20 lg:pt-40 lg:pb-28">
      {/* Background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="hero-glow-accent top-1/4 right-1/4" />
      </div>

      <Container>
        <div className="relative z-10">
          {showProduct ? (
            // Premium split layout: text left, product right
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Text Content - Left side */}
              <div className="order-2 lg:order-1 text-center lg:text-left">
                {badge && (
                  <MotionDiv {...fadeIn(0)}>
                    <Badge className="mb-4">{badge}</Badge>
                  </MotionDiv>
                )}

                <MotionDiv {...fadeIn(0)}>
                  <h1 className="heading-xl mb-3">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="text-xl md:text-2xl font-semibold text-secondary-500 mb-4 leading-snug">
                      {subtitle}
                    </p>
                  )}
                </MotionDiv>

                {description && (
                  <MotionDiv {...fadeIn(0.1)}>
                    <p className="text-body-lg text-warm-600 mb-8 max-w-lg mx-auto lg:mx-0">
                      {description}
                    </p>
                  </MotionDiv>
                )}

                {showButtons && (
                  <MotionDiv {...fadeIn(0.2)}>
                    <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 sm:gap-4">
                      <Button
                        variant="whatsapp"
                        size="lg"
                        href={getWhatsAppUrl(language)}
                        className="w-full sm:w-auto"
                        icon={
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                          </svg>
                        }
                      >
                        {t('btn.whatsapp')}
                      </Button>
                      <Button
                        variant="instagram"
                        size="lg"
                        href="https://instagram.com/otekoff.net_kzt/"
                        className="w-full sm:w-auto"
                        icon={
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                          </svg>
                        }
                      >
                        {t('btn.instagram')}
                      </Button>
                    </div>
                  </MotionDiv>
                )}
              </div>

              {/* Product Image - Right side */}
              <MotionDiv
                {...productAnimation}
                className="order-1 lg:order-2 product-image-container flex justify-center lg:justify-end"
              >
                <div className="relative">
                  <div className="product-image-glow" />
                  <img
                    src="/product.png"
                    alt="OtekOFF - средство против отёков"
                    className="product-image w-[280px] md:w-[360px] lg:w-[440px] xl:w-[500px] h-auto"
                  />
                </div>
              </MotionDiv>
            </div>
          ) : (
            // Layout without product (centered text only)
            <div className="text-center max-w-3xl mx-auto">
              {badge && (
                <MotionDiv {...fadeIn(0)}>
                  <Badge className="mb-4">{badge}</Badge>
                </MotionDiv>
              )}

              <MotionDiv {...fadeIn(0)}>
                <h1 className="heading-xl mb-3">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xl md:text-2xl font-semibold text-secondary-500 mb-4 leading-snug">
                    {subtitle}
                  </p>
                )}
              </MotionDiv>

              {description && (
                <MotionDiv {...fadeIn(0.1)}>
                  <p className="text-body-lg text-warm-500 mb-8">
                    {description}
                  </p>
                </MotionDiv>
              )}

              {showButtons && (
                <MotionDiv {...fadeIn(0.2)}>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <Button
                      variant="whatsapp"
                      size="lg"
                      href={getWhatsAppUrl(language)}
                      className="w-full sm:w-auto"
                      icon={
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                        </svg>
                      }
                    >
                      {t('btn.whatsapp')}
                    </Button>
                    <Button
                      variant="instagram"
                      size="lg"
                      href="https://instagram.com/otekoff.net_kzt/"
                      className="w-full sm:w-auto"
                      icon={
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      }
                    >
                      {t('btn.instagram')}
                    </Button>
                  </div>
                </MotionDiv>
              )}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
