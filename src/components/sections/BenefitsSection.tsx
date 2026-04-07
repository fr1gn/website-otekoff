import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const benefitsData = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    titleRu: 'Снятие отёчности',
    titleKz: 'Ісікті жеңілдету',
    descRu: 'Помогает при задержке жидкости — уходит ощущение тяжести и припухлости',
    descKz: 'Сұйықтық тоқырауында көмектеседі — ауырлық пен ісіну сезімі жеңілдейді',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    titleRu: 'Ощущение лёгкости',
    titleKz: 'Жеңілдік сезімі',
    descRu: 'Тело становится легче уже после первой процедуры — появляется тонус и энергия',
    descKz: 'Дене алғашқы рәсімнен кейін жеңілденеді — тонус пен энергия пайда болады',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    titleRu: 'Снижение стресса и усталости',
    titleKz: 'Стресс пен шаршауды азайту',
    descRu: 'Тёплая процедура помогает расслабиться, снять напряжение и восстановить силы',
    descKz: 'Жылы рәсім демалуға, күйзелісті алуға және күш-қуатты қалпына келтіруге көмектеседі',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    titleRu: 'Глубокое расслабление',
    titleKz: 'Терең демалу',
    descRu: 'Расслабляет мышцы, снижает напряжение — улучшается самочувствие и качество сна',
    descKz: 'Бұлшықеттерді босатады, күйзелісті азайтады — жалпы сезім мен ұйқы сапасы жақсарады',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    titleRu: 'Домашний уход за телом',
    titleKz: 'Үйде дене күтімі',
    descRu: 'Полноценный SPA-ритуал без выхода из дома — ванна или душ, как вам удобнее',
    descKz: 'Үйден шықпай толыққанды SPA ғұрпы — ванна немесе душ, өзіңізге ыңғайлысын таңдаңыз',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    titleRu: 'Восстановление и комфорт',
    titleKz: 'Қалпына келу және жайлылық',
    descRu: 'Идеально после нагрузок, поездок или сидячего образа жизни — поддержка комфорта тела',
    descKz: 'Жүктемеден, сапардан немесе отырмалы өмір салтынан кейін тамаша — дене жайлылығын қолдау',
  },
];

export function BenefitsSection() {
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
    <section id="benefits" className="section-spacing section-gradient">
      <Container>
        <SectionTitle
          badge={t('benefits.badge')}
          title={t('benefits.title')}
          subtitle={t('benefits.subtitle')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {benefitsData.map((item, index) => (
            <MotionDiv key={index} {...fadeInUp(index * 0.1)} className="group">
              <div className="card-premium p-6 md:p-8 h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-secondary-50 text-secondary-600 flex items-center justify-center mb-5 group-hover:bg-secondary-100 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-warm-900 mb-2">
                  {language === 'kz' ? item.titleKz : item.titleRu}
                </h3>
                <p className="text-warm-500 text-[15px] leading-relaxed">
                  {language === 'kz' ? item.descKz : item.descRu}
                </p>
              </div>
            </MotionDiv>
          ))}
        </div>
      </Container>
    </section>
  );
}
