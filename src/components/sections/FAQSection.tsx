import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

interface FAQItem {
  question: string;
  questionKz?: string;
  answer: string;
  answerKz?: string;
}

const defaultFaqItems: FAQItem[] = [
  {
    question: 'Как использовать OtekOFF?',
    questionKz: 'OtekOFF-ты қалай қолдану керек?',
    answer: 'OtekOFF применяется двумя способами: в ванне или в душе с тазиком. Вы завариваете травяной настой, добавляете солевой состав в тёплую воду и проводите процедуру около часа. После — важно тепло одеться и отдохнуть. Подробная инструкция идёт в комплекте.',
    answerKz: 'OtekOFF екі тәсілмен қолданылады: ваннада немесе тазикпен душта. Шөп тұнбасын қайнатасыз, тұз құрамын жылы суға қосасыз және шамамен бір сағат рәсім жасайсыз. Одан кейін жылы киініп демалу маңызды. Толық нұсқаулық жиынтықпен бірге келеді.',
  },
  {
    question: 'Как часто проводить процедуры?',
    questionKz: 'Рәсімдерді қаншалықты жиі жүргізу керек?',
    answer: 'Для заметного эффекта рекомендуем регулярные процедуры. Частоту подбираем индивидуально на бесплатной консультации в WhatsApp — она зависит от ваших целей и ощущений.',
    answerKz: 'Байқалатын нәтиже үшін тұрақты рәсімдерді ұсынамыз. Жиілікті WhatsApp-тағы тегін кеңесте жеке таңдаймыз — ол сіздің мақсаттарыңыз бен сезімдеріңізге байланысты.',
  },
  {
    question: 'Ванна или душ — что выбрать?',
    questionKz: 'Ванна немесе душ — нені таңдау керек?',
    answer: 'Оба способа работают. Ванна позволяет полностью погрузиться в минеральную среду, а душ с тазиком — удобная альтернатива, если ванны нет. На консультации поможем определить оптимальный вариант.',
    answerKz: 'Екі тәсіл де жұмыс істейді. Ванна минералды ортаға толық батуға мүмкіндік береді, ал тазикпен душ — ванна болмаса ыңғайлы баламасы. Кеңесте оңтайлы нұсқаны анықтауға көмектесеміз.',
  },
  {
    question: 'Когда ощущается эффект?',
    questionKz: 'Нәтиже қашан сезіледі?',
    answer: 'Ощущение лёгкости и расслабления многие отмечают уже после первой процедуры. Более устойчивый результат проявляется при регулярном использовании — обычно через 2–3 недели.',
    answerKz: 'Жеңілдік пен демалу сезімін көптеген адамдар алғашқы рәсімнен кейін байқайды. Тұрақтырақ нәтиже тұрақты қолдануда пайда болады — әдетте 2–3 аптадан кейін.',
  },
  {
    question: 'Кому подходит домашний уход с OtekOFF?',
    questionKz: 'OtekOFF-пен үйде күтім кімге жарайды?',
    answer: 'OtekOFF подходит тем, кто хочет поддержать комфорт тела в домашних условиях: при ощущении тяжести, усталости, после нагрузок, поездок или сидячего образа жизни. Это домашний ритуал ухода, а не лекарство.',
    answerKz: 'OtekOFF үй жағдайында дене жайлылығын қолдағысы келетіндерге жарайды: ауырлық, шаршау сезімінде, жүктемеден, сапардан немесе отырмалы өмір салтынан кейін. Бұл үйдегі күтім рәсімі, дәрі-дәрмек емес.',
  },
  {
    question: 'Как выбрать подходящий набор?',
    questionKz: 'Қолайлы жиынтықты қалай таңдау керек?',
    answer: 'Напишите нам в WhatsApp — мы поможем подобрать пакет под ваши цели и бюджет. Для пробы подойдёт 1 пачка, для курса — от 6. Консультация бесплатная и без давления.',
    answerKz: 'WhatsApp-қа жазыңыз — мақсаттарыңыз бен бюджетіңізге қарай пакет таңдауға көмектесеміз. Сынап көру үшін 1 бума жеткілікті, курс үшін — 6-дан бастап. Кеңес тегін және еш қысымсыз.',
  },
];

interface FAQSectionProps {
  items?: FAQItem[];
  showTitle?: boolean;
  limit?: number;
}

export function FAQSection({ items = defaultFaqItems, showTitle = true, limit }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();

  const displayItems = limit ? items.slice(0, limit) : items;

  const fadeInUp = (delay: number) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: isMobile ? '-30px' : '-40px' },
          transition: { duration, delay, ease },
        };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  return (
    <section className="section-spacing section-gradient-reverse">
      <Container size="md">
        {showTitle && (
          <SectionTitle
            badge={t('faq.badge')}
            title={t('faq.title')}
            subtitle={t('faq.subtitle')}
          />
        )}

        <div className="space-y-3">
          {displayItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <MotionDiv key={index} {...fadeInUp(index * 0.05)}>
                <div
                  className={`bg-white rounded-xl overflow-hidden transition-shadow duration-200 ${
                    isOpen ? 'shadow-md' : 'shadow-sm hover:shadow-md'
                  }`}
                >
                  <button
                    className="w-full px-6 py-5 flex items-center justify-between text-left group"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium text-warm-900 pr-4 text-[15px] md:text-base leading-snug group-hover:text-secondary-600 transition-colors duration-150">
                      {language === 'kz' && item.questionKz ? item.questionKz : item.question}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-secondary-100 text-secondary-600 rotate-45'
                          : 'bg-warm-100 text-warm-500 group-hover:bg-secondary-50 group-hover:text-secondary-500'
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </div>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-5 text-warm-600 text-[15px] leading-relaxed border-t border-warm-100 pt-4">
                        {language === 'kz' && item.answerKz ? item.answerKz : item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              </MotionDiv>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
