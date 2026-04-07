import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const steps = [
  {
    number: '01',
    titleRu: 'Тепло + вода + состав',
    titleKz: 'Жылылық + су + құрам',
    descRu: 'Минеральный комплекс растворяется в тёплой воде — создаётся среда, которая мягко воздействует через кожу',
    descKz: 'Минералды кешен жылы суда ериді — тері арқылы жұмсақ әсер ететін орта жасалады',
  },
  {
    number: '02',
    titleRu: 'Улучшение циркуляции',
    titleKz: 'Циркуляцияны жақсарту',
    descRu: 'Тепло расширяет сосуды, улучшает кровообращение и запускает лимфоток — уходит ощущение застоя',
    descKz: 'Жылылық тамырларды кеңейтеді, қан айналымын жақсартады және лимфа ағымын іске қосады — тоқырау сезімі жойылады',
  },
  {
    number: '03',
    titleRu: 'Расслабление и восстановление',
    titleKz: 'Демалу және қалпына келу',
    descRu: 'Процедура расслабляет тело и снижает стресс. При регулярном применении эффект становится заметнее',
    descKz: 'Рәсім денені босатады және стрессті азайтады. Тұрақты қолдануда нәтиже айқынырақ болады',
  },
];

interface HowItWorksSectionProps {
  showTitle?: boolean;
}

export function HowItWorksSection({ showTitle = true }: HowItWorksSectionProps) {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();

  const fadeInUp = (delay: number) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: isMobile ? '-40px' : '-60px' },
          transition: { duration, delay, ease },
        };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  return (
    <section className="section-spacing section-white">
      <Container>
        {showTitle && (
          <SectionTitle
            badge={t('how.badge')}
            title={t('how.title')}
            subtitle={t('how.subtitle')}
          />
        )}

        <div className="relative">
          {/* Timeline connector - desktop only */}
          <div className="hidden md:block absolute top-[60px] left-[calc(16.67%+40px)] right-[calc(16.67%+40px)] h-[2px] bg-gradient-to-r from-secondary-200 via-secondary-300 to-secondary-200" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <MotionDiv
                key={index}
                {...fadeInUp(index * 0.15)}
                className="relative"
              >
                <div className="card-premium p-6 md:p-8 text-center h-full">
                  {/* Step number */}
                  <div className="relative inline-flex mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-white">{step.number}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-warm-900 mb-3">
                    {language === 'kz' ? step.titleKz : step.titleRu}
                  </h3>
                  <p className="text-warm-500 text-[15px] leading-relaxed">
                    {language === 'kz' ? step.descKz : step.descRu}
                  </p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
