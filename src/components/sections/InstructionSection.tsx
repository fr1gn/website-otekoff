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
    titleRu: 'Подготовьте настой',
    titleKz: 'Тұнбаны дайындаңыз',
    descRu: 'Заварите травяной пакетик из набора в кипятке и дайте настояться 15–20 минут.',
    descKz: 'Жиынтықтағы шөптер пакетін қайнаған суға қайнатыңыз, 15–20 минут тұндырыңыз.',
  },
  {
    number: '02',
    titleRu: 'Наберите ванну',
    titleKz: 'Ваннаны толтырыңыз',
    descRu: 'Наполните ванну тёплой водой наполовину. Добавьте солевой состав и травяной настой.',
    descKz: 'Ваннаны жартылай жылы сумен толтырыңыз. Тұз құрамы мен шөп тұнбасын қосыңыз.',
  },
  {
    number: '03',
    titleRu: 'Проведите процедуру',
    titleKz: 'Рәсімді жүргізіңіз',
    descRu: 'Расслабьтесь в тёплой воде около часа. Поддерживайте комфортную температуру и делайте лёгкий массаж.',
    descKz: 'Шамамен бір сағат жылы суда демалыңыз. Ыңғайлы температураны ұстаңыз, жеңіл массаж жасаңыз.',
  },
  {
    number: '04',
    titleRu: 'Завершите уход',
    titleKz: 'Күтімді аяқтаңыз',
    descRu: 'Оставшуюся солевую смесь нанесите на тело мягкими массирующими движениями.',
    descKz: 'Қалған тұз қоспасын денеге жұмсақ массаж қимылдарымен жағыңыз.',
  },
  {
    number: '05',
    titleRu: 'Отдохните в тепле',
    titleKz: 'Жылылықта демалыңыз',
    descRu: 'После процедуры оденьтесь тепло, укройтесь одеялом и пейте тёплую воду. Дайте телу отдохнуть.',
    descKz: 'Рәсімнен кейін жылы киініңіз, көрпемен жабылыңыз, жылы су ішіңіз. Денеге демалуға мүмкіндік беріңіз.',
  },
];

const showerSteps = [
  {
    number: '01',
    titleRu: 'Подготовьте настой',
    titleKz: 'Тұнбаны дайындаңыз',
    descRu: 'Залейте травяной пакетик кипятком и настаивайте 30 минут.',
    descKz: 'Шөптер пакетін қайнаған суға құйып, 30 минут тұндырыңыз.',
  },
  {
    number: '02',
    titleRu: 'Прогрейте тело',
    titleKz: 'Денені жылытыңыз',
    descRu: 'Примите горячий душ, чтобы тело хорошо прогрелось и раскрылись поры.',
    descKz: 'Дене жақсы жылыну және тесіктер ашылу үшін ыстық душ қабылдаңыз.',
  },
  {
    number: '03',
    titleRu: 'Нанесите состав',
    titleKz: 'Құрамды жағыңыз',
    descRu: 'В тазик добавьте настой трав, тёплую воду и солевой состав. Нанесите смесь на тело массирующими движениями.',
    descKz: 'Тазға шөп тұнбасын, жылы суды және тұз құрамын қосыңыз. Қоспаны денеге массаж қимылдарымен жағыңыз.',
  },
  {
    number: '04',
    titleRu: 'Выдержите процедуру',
    titleKz: 'Рәсімді ұстаңыз',
    descRu: 'Дайте составу подействовать. Сохраняйте тепло — можно оставаться в парной среде душа.',
    descKz: 'Құрамға әсер етуге уақыт беріңіз. Жылылықты сақтаңыз — душтың бу ортасында қала аласыз.',
  },
  {
    number: '05',
    titleRu: 'Ополоснитесь и отдохните',
    titleKz: 'Шайылып, демалыңыз',
    descRu: 'Смойте остатки, оденьтесь тепло и укройтесь одеялом. Пейте тёплую воду и дайте телу восстановиться.',
    descKz: 'Қалдықтарды шайыңыз, жылы киініңіз, көрпемен жабылыңыз. Жылы су ішіңіз, денеге қалпына келуге мүмкіндік беріңіз.',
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
