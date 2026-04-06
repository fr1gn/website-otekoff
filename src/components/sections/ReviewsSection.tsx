import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const reviewsData = [
  {
    nameRu: 'Айгуль М.',
    nameKz: 'Айгүл М.',
    cityRu: 'Астана',
    cityKz: 'Астана',
    textRu: 'Уже после первой недели заметила результат. Отёки на ногах стали значительно меньше. Очень довольна!',
    textKz: 'Бірінші аптадан кейін нәтижені байқадым. Аяқтардағы ісік айтарлықтай азайды. Өте ризамын!',
    rating: 5,
  },
  {
    nameRu: 'Марат К.',
    nameKz: 'Марат Қ.',
    cityRu: 'Алматы',
    cityKz: 'Алматы',
    textRu: 'Заказывал для мамы. Она принимает уже второй курс и говорит, что чувствует себя намного лучше.',
    textKz: 'Анама тапсырыс бердім. Ол екінші курсты қабылдап жатыр және өзін әлдеқайда жақсы сезінетінін айтады.',
    rating: 5,
  },
  {
    nameRu: 'Динара С.',
    nameKz: 'Динара С.',
    cityRu: 'Караганда',
    cityKz: 'Қарағанды',
    textRu: 'Натуральный состав — это главное для меня. Результат пришёл не сразу, но уже через 2 недели я почувствовала разницу.',
    textKz: 'Табиғи құрам — мен үшін ең бастысы. Нәтиже бірден келмеді, бірақ 2 аптадан кейін айырмашылықты сездім.',
    rating: 4,
  },
  {
    nameRu: 'Сауле Т.',
    nameKz: 'Сәуле Т.',
    cityRu: 'Шымкент',
    cityKz: 'Шымкент',
    textRu: 'Консультация в WhatsApp была очень полезной. Подобрали мне подходящий курс. Рекомендую всем!',
    textKz: 'WhatsApp-тағы кеңес өте пайдалы болды. Маған сәйкес курс таңдап берді. Барлығына ұсынамын!',
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? 'text-yellow-400' : 'text-warm-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewsSection() {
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
    <section id="reviews" className="section-spacing section-gradient-reverse">
      <Container>
        <SectionTitle
          badge={t('reviews.badge')}
          title={t('reviews.title')}
          subtitle={t('reviews.subtitle')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          {reviewsData.map((review, index) => (
            <MotionDiv key={index} {...fadeInUp(index * 0.1)} className="group">
              <div className="card-premium p-6 md:p-8 h-full flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-100 text-secondary-600 flex items-center justify-center font-semibold text-sm">
                    {(language === 'kz' ? review.nameKz : review.nameRu).charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-warm-900 text-sm">
                      {language === 'kz' ? review.nameKz : review.nameRu}
                    </p>
                    <p className="text-warm-400 text-xs">
                      {language === 'kz' ? review.cityKz : review.cityRu}
                    </p>
                  </div>
                </div>
                <StarRating rating={review.rating} />
                <p className="text-warm-600 text-[15px] leading-relaxed mt-3 flex-1">
                  «{language === 'kz' ? review.textKz : review.textRu}»
                </p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </Container>
    </section>
  );
}
