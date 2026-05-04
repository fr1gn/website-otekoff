import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';

const packages = [
  {
    quantity: 1,
    price: '10 000',
    pricePerUnit: '10 000',
    descriptionRu: 'Попробовать',
    descriptionKz: 'Сынап көру',
    popular: false,
  },
  {
    quantity: 6,
    price: '44 900',
    pricePerUnit: '7 483',
    descriptionRu: 'Базовый курс',
    descriptionKz: 'Базалық курс',
    popular: false,
  },
  {
    quantity: 12,
    price: '64 900',
    pricePerUnit: '5 408',
    descriptionRu: 'Оптимальный выбор',
    descriptionKz: 'Оңтайлы таңдау',
    popular: true,
  },
  {
    quantity: 24,
    price: '120 000',
    pricePerUnit: '5 000',
    descriptionRu: 'Полный курс',
    descriptionKz: 'Толық курс',
    popular: false,
  },
];

interface PricingSectionProps {
  showTitle?: boolean;
}

export function PricingSection({ showTitle = true }: PricingSectionProps) {
  const { shouldAnimate, duration, stagger, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();

  const fadeInUp = (delay: number) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: isMobile ? '-40px' : '-60px' },
          transition: { duration, delay: delay * stagger, ease },
        };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  const getPackText = (quantity: number) => {
    if (quantity === 1) return t('pricing.pack');
    if (quantity < 5) return t('pricing.packs2');
    return t('pricing.packs5');
  };

  const getDescription = (pkg: typeof packages[0]) => {
    return language === 'kz' ? pkg.descriptionKz : pkg.descriptionRu;
  };

  const btnLabel = language === 'kz' ? 'Кеңес алу' : 'Получить консультацию';

  return (
    <section id="pricing" className="section-spacing section-gradient">
      <Container>
        {showTitle && (
          <SectionTitle
            badge={t('pricing.badge')}
            title={t('pricing.title')}
            subtitle={t('pricing.subtitle')}
          />
        )}

        {/* Mobile: vertical stack */}
        <div className="space-y-4 lg:hidden">
          {packages.map((pkg, index) => (
            <MotionDiv
              key={index}
              {...fadeInUp(index * 0.1)}
            >
              <div
                className={`relative rounded-2xl p-5 ${
                  pkg.popular
                    ? 'bg-white border-2 border-secondary-400 shadow-[0_8px_32px_rgba(12,140,233,0.12)]'
                    : 'bg-white shadow-sm border border-warm-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-4">
                    <span className="inline-block px-3 py-1 bg-secondary-500 text-white text-xs font-semibold rounded-full shadow-md">
                      {t('pricing.popular')}
                    </span>
                  </div>
                )}

                <div className={pkg.popular ? 'pt-1' : ''}>
                  {/* Top row: description + quantity */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <p className="text-sm text-warm-500">{getDescription(pkg)}</p>
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-2xl font-bold ${pkg.popular ? 'text-secondary-600' : 'text-warm-900'}`}>
                        {pkg.quantity}
                      </span>
                      <span className="text-sm text-warm-500">{getPackText(pkg.quantity)}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className={`border-t mb-3 ${pkg.popular ? 'border-secondary-100' : 'border-warm-100'}`} />

                  {/* Price row + button */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className={`text-2xl font-extrabold whitespace-nowrap ${pkg.popular ? 'text-secondary-600' : 'text-warm-900'}`}>
                        {pkg.price} ₸
                      </div>
                      <p className="text-xs text-warm-400 mt-0.5">{pkg.pricePerUnit} ₸ / {language === 'kz' ? 'дана' : 'шт'}</p>
                    </div>
                    <Button
                      variant={pkg.popular ? 'primary' : 'outline'}
                      size="sm"
                      href={getWhatsAppUrl(language)}
                      className="shrink-0"
                    >
                      {btnLabel}
                    </Button>
                  </div>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>

        {/* Desktop: 4 columns */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-6 lg:items-stretch">
          {packages.map((pkg, index) => (
            <MotionDiv
              key={index}
              {...fadeInUp(index * 0.1)}
              className={pkg.popular ? 'lg:-mt-4 lg:-mb-4' : ''}
            >
              <div
                className={`relative h-full rounded-2xl p-8 flex flex-col ${
                  pkg.popular
                    ? 'bg-white border-2 border-secondary-400 shadow-[0_12px_40px_rgba(12,140,233,0.15)]'
                    : 'bg-white shadow-sm border border-warm-100 hover:shadow-md hover:border-warm-200 transition-all'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-block px-4 py-1.5 bg-secondary-500 text-white text-sm font-semibold rounded-full shadow-lg">
                      {t('pricing.popular')}
                    </span>
                  </div>
                )}

                <div className={`text-center ${pkg.popular ? 'pt-4' : ''}`}>
                  <p className="text-sm text-warm-500 mb-3">{getDescription(pkg)}</p>

                  <div className="mb-1">
                    <span className={`text-5xl font-bold ${pkg.popular ? 'text-secondary-600' : 'text-warm-900'}`}>
                      {pkg.quantity}
                    </span>
                  </div>
                  <p className="text-warm-500 mb-6">{getPackText(pkg.quantity)}</p>

                  <div className={`py-4 border-t border-b mb-6 ${pkg.popular ? 'border-secondary-100' : 'border-warm-100'}`}>
                    <div className={`text-2xl font-bold ${pkg.popular ? 'text-secondary-600' : 'text-warm-900'}`}>
                      {pkg.price} ₸
                    </div>
                    <p className="text-sm text-warm-400 mt-1">{pkg.pricePerUnit} ₸ {language === 'kz' ? 'бір данаға' : 'за штуку'}</p>
                  </div>
                </div>

                <div className="mt-auto">
                  <Button
                    variant={pkg.popular ? 'primary' : 'outline'}
                    size={pkg.popular ? 'lg' : 'md'}
                    className="w-full"
                    href={getWhatsAppUrl(language)}
                  >
                    {btnLabel}
                  </Button>
                </div>
              </div>
            </MotionDiv>
          ))}
        </div>
      </Container>
    </section>
  );
}
