import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

export function SummarySection() {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language } = useLanguage();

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

  const stepsRu = [
    'Сначала убираем застой жидкости и «разгружаем» организм',
    'Затем тело начинает нормально функционировать',
    'И уже потом даёт результат по весу, объёмам и самочувствию',
  ];

  const stepsKz = [
    'Алдымен сұйықтық тоқырауын жоямыз және ағзаны «жеңілдетеміз»',
    'Содан кейін дене қалыпты жұмыс істей бастайды',
    'Және содан кейін салмақ, көлем және жағдай бойынша нәтиже береді',
  ];

  const steps = language === 'kz' ? stepsKz : stepsRu;

  return (
    <section className="section-spacing bg-gradient-to-br from-secondary-50/40 via-white to-secondary-100/30">
      <Container size="sm">
        <SectionTitle
          badge={language === 'kz' ? 'ҚОРЫТЫНДЫ' : 'ИТОГ'}
          title={language === 'kz' ? 'Қарапайым тілмен' : 'Простым языком'}
          subtitle={language === 'kz'
            ? 'OtekOFF қалай жұмыс істейді — 3 қадам'
            : 'Как работает OtekOFF — 3 этапа'}
        />

        <div className="space-y-4 max-w-2xl mx-auto">
          {steps.map((step, index) => (
            <MotionDiv
              key={index}
              {...fadeInUp(index * 0.1)}
              className="flex items-start gap-4"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-md">
                <span className="text-sm font-bold text-white">{index + 1}</span>
              </div>
              <p className="text-warm-700 text-[16px] leading-relaxed pt-2">
                {step}
              </p>
            </MotionDiv>
          ))}
        </div>

        <MotionDiv {...fadeInUp(0.4)} className="mt-8">
          <div className="card-premium p-6 md:p-8 text-center max-w-2xl mx-auto">
            <p className="text-warm-600 text-[15px] leading-relaxed mb-3">
              {language === 'kz'
                ? 'Толық курстан өтуді ұсынамыз: аптасына 3 рет шомылу (мысалы, дс-ср-жм немесе сс-бс-сб). Барлығы 4 апта курс + қосымша ұсыныстар, су ішу, тамақтану, аштықтанбау.'
                : 'Рекомендуем пройти полный курс: купаться 3 раза в неделю (например, пн-ср-пт или вт-чт-сб). Итого 4 недели купания + доп рекомендации, пить воду, есть еду, не голодать.'}
            </p>
            <p className="text-secondary-600 font-semibold text-sm">
              {language === 'kz'
                ? '⚡ Бұл медикаментозды емес. Бұл жылылық, тері мен циркуляция арқылы ағзаның табиғи процестерін іске қосу.'
                : '⚡ Это не медикаментозное воздействие. Это запуск естественных процессов организма через тепло, кожу и циркуляцию.'}
            </p>
          </div>
        </MotionDiv>
      </Container>
    </section>
  );
}
