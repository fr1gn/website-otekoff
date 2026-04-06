import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

type TabType = 'bath' | 'shower';

const bathSteps = [
  {
    number: '01',
    titleRu: 'Заварите травы',
    titleKz: 'Шөптерді қайнатыңыз',
    descRu: 'Заварите пакетик трав из набора в кипятке. Дайте настояться 15–20 минут.',
    descKz: 'Жиынтықтағы шөптер пакетін қайнаған суға қайнатыңыз. 15–20 минут тұндырыңыз.',
  },
  {
    number: '02',
    titleRu: 'Подготовьте ванну',
    titleKz: 'Ваннаны дайындаңыз',
    descRu: 'Наполните ванну наполовину тёплой водой. Добавьте солевую смесь и настой трав.',
    descKz: 'Ваннаны жартылай жылы сумен толтырыңыз. Тұз қоспасы мен шөп тұнбасын қосыңыз.',
  },
  {
    number: '03',
    titleRu: 'Принимайте ванну',
    titleKz: 'Ванна қабылдаңыз',
    descRu: 'Погрузитесь в ванну на ~1 час. Поддерживайте комфортную температуру, делайте лёгкий массаж.',
    descKz: '~1 сағатқа ваннаға батыңыз. Ыңғайлы температураны ұстаңыз, жеңіл массаж жасаңыз.',
  },
  {
    number: '04',
    titleRu: 'Нанесите остатки смеси',
    titleKz: 'Қалған қоспаны жағыңыз',
    descRu: 'Разотрите оставшуюся солевую смесь по проблемным зонам: живот, бёдра, поясница.',
    descKz: 'Қалған тұз қоспасын проблемалы аймақтарға жағыңыз: іш, жамбас, бел.',
  },
  {
    number: '05',
    titleRu: 'Укутайтесь и отдохните',
    titleKz: 'Жылы киініп демалыңыз',
    descRu: 'После ванны оденьтесь тепло, лягте под одеяло. Пейте тёплую воду.',
    descKz: 'Ваннадан кейін жылы киініңіз, көрпенің астына жатыңыз. Жылы су ішіңіз.',
  },
];

const showerSteps = [
  {
    number: '01',
    titleRu: 'Заварите травы',
    titleKz: 'Шөптерді қайнатыңыз',
    descRu: 'Залейте пакетик трав кипятком и настаивайте 30 минут.',
    descKz: 'Шөптер пакетін қайнаған суға құйып, 30 минут тұндырыңыз.',
  },
  {
    number: '02',
    titleRu: 'Прогрейтесь под душем',
    titleKz: 'Душта жылыныңыз',
    descRu: 'Примите горячий душ, чтобы тело хорошо прогрелось. Создайте эффект пара.',
    descKz: 'Дене жақсы жылыну үшін ыстық душ қабылдаңыз. Бу әсерін жасаңыз.',
  },
  {
    number: '03',
    titleRu: 'Подготовьте раствор',
    titleKz: 'Ерітіндіні дайындаңыз',
    descRu: 'В тазик влейте настой трав, добавьте воду 36–38 °C и половину пачки соли.',
    descKz: 'Тазға шөп тұнбасын құйыңыз, 36–38 °C су мен жарты бума тұз қосыңыз.',
  },
  {
    number: '04',
    titleRu: 'Нанесите на тело',
    titleKz: 'Денеге жағыңыз',
    descRu: 'Оставшуюся смесь разотрите по телу: живот, поясница, бёдра, шея.',
    descKz: 'Қалған қоспаны денеге жағыңыз: іш, бел, жамбас, мойын.',
  },
  {
    number: '05',
    titleRu: 'Ополоснитесь и укутайтесь',
    titleKz: 'Шайылып, жылы киініңіз',
    descRu: 'Смойте остатки, оботритесь и оденьтесь очень тепло. Отдохните под одеялом.',
    descKz: 'Қалдықтарды шайыңыз, сүртініңіз және өте жылы киініңіз. Көрпенің астында демалыңыз.',
  },
];

export function InstructionSection() {
  const [activeTab, setActiveTab] = useState<TabType>('bath');
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();

  const steps = activeTab === 'bath' ? bathSteps : showerSteps;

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
    <section id="instruction" className="section-spacing section-white">
      <Container>
        <SectionTitle
          badge={t('instruction.badge')}
          title={t('instruction.title')}
          subtitle={t('instruction.subtitle')}
        />

        {/* Tab switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-xl bg-warm-100 p-1 gap-1">
            <button
              onClick={() => setActiveTab('bath')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'bath'
                  ? 'bg-white text-warm-900 shadow-sm'
                  : 'text-warm-500 hover:text-warm-700'
              }`}
            >
              🛁 {t('instruction.bath')}
            </button>
            <button
              onClick={() => setActiveTab('shower')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'shower'
                  ? 'bg-white text-warm-900 shadow-sm'
                  : 'text-warm-500 hover:text-warm-700'
              }`}
            >
              🚿 {t('instruction.shower')}
            </button>
          </div>
        </div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line connector */}
          <div className="absolute left-6 md:left-8 top-10 bottom-10 w-[2px] bg-gradient-to-b from-secondary-200 via-secondary-300 to-secondary-200 hidden md:block" />

          <div className="space-y-6">
            {steps.map((step, index) => (
              <MotionDiv key={`${activeTab}-${index}`} {...fadeInUp(index * 0.1)}>
                <div className="card-premium p-6 md:p-8 flex items-start gap-5 relative">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-lg flex-shrink-0 relative z-10">
                    <span className="text-lg md:text-xl font-bold text-white">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-warm-900 mb-2">
                      {language === 'kz' ? step.titleKz : step.titleRu}
                    </h3>
                    <p className="text-warm-500 text-[15px] leading-relaxed">
                      {language === 'kz' ? step.descKz : step.descRu}
                    </p>
                  </div>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
