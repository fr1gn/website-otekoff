import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Scale, Moon, Sparkles, Zap, type LucideIcon } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';
import { products, type Product } from '../../data/products';

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  Scale,
  Moon,
  Sparkles,
  Zap,
};

function ProductCard({ product, isOpen, onToggle, index }: {
  product: Product;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const { shouldAnimate, duration, stagger, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language } = useLanguage();

  const isRu = language !== 'kz';

  const fadeInUp = !shouldAnimate
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: isMobile ? '-40px' : '-60px' },
        transition: { duration, delay: index * stagger, ease },
      };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  const name = product.nameRu;
  const tagline = isRu ? product.taglineRu : product.taglineKz;
  const subtitle = isRu ? product.subtitleRu : product.subtitleKz;
  const shortDesc = isRu ? product.shortDescRu : product.shortDescKz;
  const howItWorks = isRu ? product.howItWorksRu : product.howItWorksKz;
  const result = isRu ? product.resultRu : product.resultKz;
  const useful = isRu ? product.usefulRu : product.usefulKz;
  const enhance = isRu ? product.enhanceRu : product.enhanceKz;
  const safety = isRu ? product.safetyRu : product.safetyKz;
  const summary = isRu ? product.summaryRu : product.summaryKz;
  const extra = isRu ? product.extraRu : product.extraKz;

  return (
    <MotionDiv {...fadeInUp}>
      <div
        className={`bg-white rounded-2xl overflow-hidden transition-shadow duration-300 ${
          isOpen
            ? 'shadow-[0_8px_32px_rgba(12,140,233,0.12)] ring-2 ring-secondary-200'
            : 'shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1'
        } transition-all`}
      >
        {/* Card Header — always visible */}
        <button
          className="w-full text-left p-6 md:p-8 group cursor-pointer"
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          <div className="flex items-start gap-4">
            <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-md`}>
              {(() => { const Icon = iconMap[product.icon]; return Icon ? <Icon className="w-7 h-7 text-white" /> : null; })()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-warm-400 uppercase tracking-wider mb-1">
                {subtitle}
              </p>
              <h3 className="text-lg md:text-xl font-bold text-warm-900 mb-1 group-hover:text-secondary-600 transition-colors">
                {name}
              </h3>
              <p className="text-secondary-600 font-medium text-sm mb-2">
                {tagline}
              </p>
              <p className="text-warm-500 text-sm leading-relaxed">
                {shortDesc}
              </p>
            </div>
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                isOpen
                  ? 'bg-secondary-100 text-secondary-600 rotate-180'
                  : 'bg-warm-100 text-warm-400 group-hover:bg-secondary-50 group-hover:text-secondary-500'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </button>

        {/* Expandable Details */}
        <div
          className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
          style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
        >
          <div className="overflow-hidden">
            <div className="px-6 md:px-8 pb-6 md:pb-8 border-t border-warm-100">

              {/* How it works */}
              <DetailBlock
                titleRu="Как работает система"
                titleKz="Жүйе қалай жұмыс істейді"
                isRu={isRu}
                items={howItWorks}
              />

              {/* Result */}
              <DetailBlock
                titleRu="Результат"
                titleKz="Нәтиже"
                isRu={isRu}
                items={result}
                accent
              />

              {/* Composition */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-warm-800 mb-3">
                  {isRu ? 'Состав' : 'Құрамы'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.composition.map((item, i) => (
                    <span
                      key={i}
                      className="inline-block px-3 py-1 bg-warm-100 text-warm-600 text-xs rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Useful for */}
              <DetailBlock
                titleRu="При каких состояниях может быть полезен"
                titleKz="Қандай жағдайларда пайдалы болуы мүмкін"
                isRu={isRu}
                items={useful}
              />

              {/* Extra info (Balance product) */}
              {extra && extra.length > 0 && (
                <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
                  <h4 className="text-sm font-semibold text-amber-800 mb-2">
                    {isRu ? 'Важно при уровне сахара и инсулина' : 'Қант пен инсулин деңгейінде маңызды'}
                  </h4>
                  {extra.map((item, i) => (
                    <p key={i} className="text-amber-700 text-sm leading-relaxed mb-1">
                      {item}
                    </p>
                  ))}
                </div>
              )}

              {/* Enhance */}
              <div className="mt-6 p-4 bg-secondary-50 rounded-xl">
                <h4 className="text-sm font-semibold text-secondary-700 mb-1">
                  {isRu ? 'Усиление эффекта' : 'Әсерді күшейту'}
                </h4>
                <p className="text-secondary-600 text-sm leading-relaxed">{enhance}</p>
              </div>

              {/* Safety */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-warm-800 mb-2">
                  {isRu ? 'Безопасность и ограничения' : 'Қауіпсіздік және шектеулер'}
                </h4>
                {safety.map((item, i) => (
                  <p key={i} className="text-warm-500 text-sm leading-relaxed mb-1">{item}</p>
                ))}
              </div>

              {/* Summary */}
              <div className="mt-6 p-5 bg-gradient-to-br from-secondary-50/60 to-warm-100/40 rounded-xl border border-secondary-100">
                <h4 className="text-sm font-semibold text-warm-900 mb-3">
                  {isRu ? 'ИТОГ' : 'ҚОРЫТЫНДЫ'}
                </h4>
                <p className="text-warm-600 text-sm mb-2">
                  {isRu
                    ? 'Это создание условий, при которых организм:'
                    : 'Бұл ағзаның мынадай жағдай жасау:'}
                </p>
                <ul className="space-y-1">
                  {summary.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-warm-700">
                      <span className="text-secondary-500 mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="whatsapp"
                  size="md"
                  href={getWhatsAppUrl(language)}
                  icon={
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  }
                >
                  {isRu ? 'Узнать подробнее' : 'Толығырақ білу'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionDiv>
  );
}

function DetailBlock({ titleRu, titleKz, isRu, items, accent }: {
  titleRu: string;
  titleKz: string;
  isRu: boolean;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div className="mt-6">
      <h4 className={`text-sm font-semibold mb-3 ${accent ? 'text-secondary-700' : 'text-warm-800'}`}>
        {isRu ? titleRu : titleKz}
      </h4>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-warm-600 leading-relaxed">
            <span className={`mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full ${accent ? 'bg-secondary-400' : 'bg-warm-300'}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProductsSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { t } = useLanguage();

  const handleToggle = useCallback((id: string) => {
    setOpenId(prev => prev === id ? null : id);
  }, []);

  return (
    <section id="products" className="section-spacing section-gradient">
      <Container size="md">
        <SectionTitle
          badge={t('products.badge')}
          title={t('products.title')}
          subtitle={t('products.subtitle')}
        />

        <div className="space-y-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              isOpen={openId === product.id}
              onToggle={() => handleToggle(product.id)}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
