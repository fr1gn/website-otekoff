import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
    titleRu: '84 микро- и макроэлемента',
    titleKz: '84 микро- және макроэлемент',
    descRu: 'Натуральный минеральный состав, который поддерживает водно-солевой баланс и работает через кожу',
    descKz: 'Тері арқылы жұмыс істейтін және су-тұз балансын қолдайтын табиғи минералды құрам',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
    titleRu: 'Тепло и циркуляция',
    titleKz: 'Жылылық пен циркуляция',
    descRu: 'Тёплая среда улучшает кровообращение и лимфоток — помогает снять ощущение застоя',
    descKz: 'Жылы орта қан айналымы мен лимфа ағымын жақсартады — тоқырау сезімін алуға көмектеседі',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    titleRu: 'Домашний SPA-ритуал',
    titleKz: 'Үйдегі SPA ғұрпы',
    descRu: 'Ванна или душ — два формата использования. Комфортная процедура прямо у вас дома',
    descKz: 'Ванна немесе душ — екі қолдану форматы. Үйіңізде жайлы рәсім жасаңыз',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    titleRu: 'Натуральный и безопасный',
    titleKz: 'Табиғи және қауіпсіз',
    descRu: 'Только соли и травы — без химических добавок. Поддержка естественных процессов организма',
    descKz: 'Тек тұздар мен шөптер — химиялық қоспасыз. Ағзаның табиғи процестерін қолдау',
  },
];

export function Features() {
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
    <section className="section-spacing section-gradient-reverse">
      <Container>
        <SectionTitle
          badge={t('features.badge')}
          title={t('features.title')}
          subtitle={t('features.subtitle')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <MotionDiv
              key={index}
              {...fadeInUp(index * 0.1)}
              className="group"
            >
              <div className="card-premium p-6 md:p-8 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-secondary-50 text-secondary-600 flex items-center justify-center mb-5 group-hover:bg-secondary-100 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-warm-900 mb-2">
                  {language === 'kz' ? feature.titleKz : feature.titleRu}
                </h3>
                <p className="text-warm-500 text-[15px] leading-relaxed">
                  {language === 'kz' ? feature.descKz : feature.descRu}
                </p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </Container>
    </section>
  );
}
