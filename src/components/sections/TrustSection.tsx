import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const trustItems = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    titleRu: 'Производство',
    titleKz: 'Өндіріс',
    descRu: 'Казахстан, Астана',
    descKz: 'Қазақстан, Астана',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    titleRu: 'Сертификаты',
    titleKz: 'Сертификаттар',
    descRu: 'Подтверждённое качество',
    descKz: 'Расталған сапа',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    titleRu: 'Натуральный состав',
    titleKz: 'Табиғи құрам',
    descRu: 'Без химических добавок',
    descKz: 'Химиялық қоспасыз',
  },
];

export function TrustSection() {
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

  return (
    <section className="section-spacing section-white">
      <Container>
        <SectionTitle
          title={t('trust.title')}
          subtitle={t('trust.subtitle')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {trustItems.map((item, index) => (
            <MotionDiv
              key={index}
              {...fadeInUp(index * 0.1)}
              className="group"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary-50 to-secondary-100 text-secondary-600 mb-5 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-warm-900 mb-2">
                  {language === 'kz' ? item.titleKz : item.titleRu}
                </h3>
                <p className="text-warm-500">{language === 'kz' ? item.descKz : item.descRu}</p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </Container>
    </section>
  );
}
