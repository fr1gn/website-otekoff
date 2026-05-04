import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const steps = [
  {
    number: '01',
    titleRu: 'Расширение сосудов и циркуляция',
    titleKz: 'Тамырларды кеңейту және циркуляция',
    descRu: 'Тёплая вода расширяет сосуды → усиливается кровообращение → ткани начинают получать больше кислорода и питания. Это важно, потому что при застое жидкости циркуляция всегда замедлена.',
    descKz: 'Жылы су тамырларды кеңейтеді → қан айналымы күшейеді → тіндер көбірек оттегі мен қоректену ала бастайды. Бұл маңызды, себебі сұйықтық тоқырауында циркуляция әрқашан баяулайды.',
  },
  {
    number: '02',
    titleRu: 'Запуск лимфатической системы',
    titleKz: 'Лимфа жүйесін іске қосу',
    descRu: 'Лимфа отвечает за выведение лишней жидкости и продуктов обмена. При тепловом воздействии и активных компонентах лимфоток ускоряется → уходит застой жидкости → уменьшаются отёки.',
    descKz: 'Лимфа артық сұйықтық пен зат алмасу өнімдерін шығаруға жауапты. Жылылық пен белсенді компоненттер арқылы лимфа ағымы жылдамдайды → сұйықтық тоқырауы кетеді → ісік азаяды.',
  },
  {
    number: '03',
    titleRu: 'Выведение через кожу',
    titleKz: 'Тері арқылы шығару',
    descRu: 'Во время и после купания усиливается потоотделение → кожа начинает активно выводить продукты обмена → снижается внутренняя «нагрузка» на организм. Появляется ощущение лёгкости и «чистоты» в теле.',
    descKz: 'Шомылу кезінде және одан кейін терлеу күшейеді → тері зат алмасу өнімдерін белсенді шығара бастайды → ағзаға ішкі «жүктеме» азаяды. Денеде жеңілдік пен «тазалық» сезімі пайда болады.',
  },
  {
    number: '04',
    titleRu: 'Снижение стресса и кортизола',
    titleKz: 'Стресс пен кортизолды азайту',
    descRu: 'Тёплая ванна, душ или баня + OTEKOFF → расслабляют нервную систему → снижается уровень кортизола. Высокий кортизол = задержка воды, тяга к сладкому, набор веса.',
    descKz: 'Жылы ванна, душ немесе монша + OTEKOFF → жүйке жүйесін босатады → кортизол деңгейі төмендейді. Жоғары кортизол = су тоқырауы, тәттіге құмарлық, салмақ жинау.',
  },
  {
    number: '05',
    titleRu: 'Восстановление сна и гормонов',
    titleKz: 'Ұйқы мен гормондарды қалпына келтіру',
    descRu: 'После глубокого расслабления улучшается сон → во сне запускается выработка гормонов восстановления. Это влияет на обмен веществ, энергию, жиросжигание и общее состояние организма.',
    descKz: 'Терең босаңсудан кейін ұйқы жақсарады → ұйқы кезінде қалпына келтіру гормондарының өндірісі іске қосылады. Бұл зат алмасуға, энергияға, май жағуға және ағзаның жалпы жағдайына әсер етеді.',
  },
  {
    number: '06',
    titleRu: 'Запуск метаболизма и липолиза',
    titleKz: 'Зат алмасу мен липолизді іске қосу',
    descRu: 'Когда уходит лишняя вода, улучшается циркуляция и снижается стресс — организм переходит из режима «накопления» в режим «расхода». И только в этом состоянии начинает нормально работать жиросжигание.',
    descKz: 'Артық су кеткенде, циркуляция жақсарып, стресс азайғанда — ағза «жинау» режимінен «жұмсау» режиміне көшеді. Тек осы жағдайда май жағу қалыпты жұмыс істей бастайды.',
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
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
