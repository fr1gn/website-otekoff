import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';

const benefits = [
  {
    titleRu: 'Бесплатное тестирование',
    titleKz: 'Тегін сынақтан өткізу',
    descRu: 'Возможность попробовать продукт без обязательств',
    descKz: 'Өнімді міндеттемесіз сынап көру мүмкіндігі',
  },
  {
    titleRu: 'Персональное сопровождение',
    titleKz: 'Жеке сүйемелдеу',
    descRu: 'Индивидуальный подход и поддержка на каждом этапе',
    descKz: 'Әр кезеңде жеке тәсіл мен қолдау',
  },
  {
    titleRu: 'Ограниченные места',
    titleKz: 'Шектеулі орындар',
    descRu: 'Только для отобранных участников программы',
    descKz: 'Тек бағдарламаның іріктелген қатысушылары үшін',
  },
];

const conditions = [
  {
    titleRu: 'Готовность сниматься на видео',
    titleKz: 'Бейнеге түсуге дайындық',
  },
  {
    titleRu: 'Проведение замеров тела',
    titleKz: 'Дене өлшемдерін жүргізу',
  },
  {
    titleRu: 'Честный отзыв о продукте',
    titleKz: 'Өнім туралы адал пікір',
  },
  {
    titleRu: 'Возможность посетить офис OTEKOFF',
    titleKz: 'OTEKOFF кеңсесіне келу мүмкіндігі',
  },
];

export function BecomeModelSection() {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();

  const fadeIn = (delay: number) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: isMobile ? '-40px' : '-60px' },
          transition: { duration, delay, ease },
        };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  return (
    <section className="section-spacing relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f0f7ff 50%, #ffffff 100%)' }}>
      {/* Subtle background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-secondary-200/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-secondary-100/40 to-transparent rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Text content */}
          <MotionDiv {...fadeIn(0)}>
            <span className="inline-block px-4 py-1.5 bg-secondary-100 text-secondary-700 rounded-full text-sm font-medium mb-6">
              {t('model.badge')}
            </span>
            <h2 className="heading-lg text-warm-900 mb-6">
              {t('model.title')}
            </h2>
            <p className="text-lg text-warm-600 mb-8 leading-relaxed">
              {t('model.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="whatsapp"
                size="lg"
                href={getWhatsAppUrl(language)}
                icon={
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                }
              >
                {t('btn.apply')}
              </Button>
              <Link to="/become-model">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-secondary-300 text-secondary-700 hover:bg-secondary-50 hover:border-secondary-400"
                >
                  {t('btn.learnMore')}
                </Button>
              </Link>
            </div>
          </MotionDiv>

          {/* Right side - Benefits & Conditions */}
          <MotionDiv {...fadeIn(0.2)}>
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-warm-200">
              <div className="space-y-5">
                {benefits.map((benefit, index) => (
                  <MotionDiv
                    key={index}
                    {...fadeIn(0.3 + index * 0.1)}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-secondary-100 flex items-center justify-center text-secondary-600 flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-warm-900 mb-1">{language === 'kz' ? benefit.titleKz : benefit.titleRu}</h4>
                      <p className="text-warm-500 text-sm leading-relaxed">{language === 'kz' ? benefit.descKz : benefit.descRu}</p>
                    </div>
                  </MotionDiv>
                ))}
              </div>

              {/* Conditions */}
              <div className="mt-6 pt-6 border-t border-warm-100">
                <h4 className="text-sm font-semibold text-warm-700 mb-4">
                  {language === 'kz' ? 'Қатысу шарттары' : 'Условия участия'}
                </h4>
                <div className="space-y-3">
                  {conditions.map((condition, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 flex-shrink-0">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                        </svg>
                      </div>
                      <span className="text-warm-600 text-sm">{language === 'kz' ? condition.titleKz : condition.titleRu}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionDiv>
        </div>
      </Container>
    </section>
  );
}
