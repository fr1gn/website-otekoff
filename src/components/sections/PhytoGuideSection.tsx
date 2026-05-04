import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Droplets, Scale, Moon, Sparkles, Zap,
  Clock, Thermometer, GlassWater, ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';

const iconMap: Record<string, LucideIcon> = {
  Droplets, Scale, Moon, Sparkles, Zap,
};

/* ── brewing steps ── */
const brewingStepsRu = [
  'Поместите 1 фильтр-пакет в ёмкость',
  'Залейте 500–1000 мл горячей воды (80–95°C) — не кипятком «в бурлении», а чуть остывшей',
  'Обязательно накройте крышкой — это важно: сохраняются эфирные масла и активные вещества',
  'Настоять 15–20 минут',
  'Можно слегка прижать пакетик ложкой после заваривания для усиления концентрации',
];
const brewingStepsKz = [
  '1 сүзгі-пакетті ыдысқа салыңыз',
  '500–1000 мл ыстық су (80–95°C) құйыңыз — «бұрқырап» қайнаған емес, сәл суытылған',
  'Міндетті түрде қақпақпен жабыңыз — бұл маңызды: эфир майлары мен белсенді заттар сақталады',
  '15–20 минут тұндырыңыз',
  'Тұндырғаннан кейін пакетті қасықпен сәл басуға болады — концентрацияны күшейту үшін',
];

/* ── drinking schedule per product ── */
const scheduleRu: Record<string, string> = {
  'DRAIN & METABOLIC BOOST': 'за 20–30 мин до еды или между приёмами пищи, утром и днём',
  'BALANCE — SUGAR & INSULIN SUPPORT': 'за 20–30 мин до еды (лучше всего)',
  'NIGHT — RESET & HORMONE BALANCE': 'через 1–2 часа после еды, за 30–60 минут до сна',
  'SKIN — CLEAR & RECOVERY BALANCE': 'между приёмами пищи или до еды',
  'RECOVERY — WEIGHT & ENERGY BALANCE': 'после еды',
};
const scheduleKz: Record<string, string> = {
  'DRAIN & METABOLIC BOOST': 'тамақтан 20–30 мин бұрын немесе тамақ аралығында, таңертең және күндіз',
  'BALANCE — SUGAR & INSULIN SUPPORT': 'тамақтан 20–30 мин бұрын (ең жақсысы)',
  'NIGHT — RESET & HORMONE BALANCE': 'тамақтан 1–2 сағат кейін, ұйқыдан 30–60 минут бұрын',
  'SKIN — CLEAR & RECOVERY BALANCE': 'тамақ аралығында немесе тамақтан бұрын',
  'RECOVERY — WEIGHT & ENERGY BALANCE': 'тамақтан кейін',
};

const scheduleIcons: Record<string, string> = {
  'DRAIN & METABOLIC BOOST': 'Droplets',
  'BALANCE — SUGAR & INSULIN SUPPORT': 'Scale',
  'NIGHT — RESET & HORMONE BALANCE': 'Moon',
  'SKIN — CLEAR & RECOVERY BALANCE': 'Sparkles',
  'RECOVERY — WEIGHT & ENERGY BALANCE': 'Zap',
};

const scheduleColors: Record<string, string> = {
  'DRAIN & METABOLIC BOOST': 'from-blue-500 to-cyan-500',
  'BALANCE — SUGAR & INSULIN SUPPORT': 'from-emerald-500 to-teal-500',
  'NIGHT — RESET & HORMONE BALANCE': 'from-violet-500 to-purple-500',
  'SKIN — CLEAR & RECOVERY BALANCE': 'from-green-500 to-emerald-500',
  'RECOVERY — WEIGHT & ENERGY BALANCE': 'from-amber-500 to-orange-500',
};

/* ── enhance tips ── */
const enhanceTipsRu = [
  { label: 'Сильный эффект', desc: 'настаивать 20–25 минут, объём воды 500–700 мл' },
  { label: 'Мягкий режим', desc: '700–1000 мл, стандартные 15 минут' },
];
const enhanceTipsKz = [
  { label: 'Күшті әсер', desc: '20–25 минут тұндыру, су көлемі 500–700 мл' },
  { label: 'Жұмсақ режим', desc: '700–1000 мл, стандартты 15 минут' },
];

/* ── combinations ── */
interface Combo {
  ids: [string, string];
  namesRu: [string, string];
  namesKz: [string, string];
  icons: [string, string];
  colors: [string, string];
  labelRu: string;
  labelKz: string;
  timeRu: [string, string];
  timeKz: [string, string];
  benefitRu: string;
  benefitKz: string;
}

const combinations: Combo[] = [
  {
    ids: ['drain', 'balance'],
    namesRu: ['DRAIN & METABOLIC BOOST', 'BALANCE — SUGAR & INSULIN SUPPORT'],
    namesKz: ['DRAIN & METABOLIC BOOST', 'BALANCE — SUGAR & INSULIN SUPPORT'],
    icons: ['Droplets', 'Scale'],
    colors: ['from-blue-500 to-cyan-500', 'from-emerald-500 to-teal-500'],
    labelRu: 'отёки + вес + сахар',
    labelKz: 'ісік + салмақ + қант',
    timeRu: ['утро: DRAIN', 'день: BALANCE'],
    timeKz: ['таңертең: DRAIN', 'күндіз: BALANCE'],
    benefitRu: 'усиливает снижение объёмов и контроль аппетита',
    benefitKz: 'көлемдерді азайтуды және тәбетті бақылауды күшейтеді',
  },
  {
    ids: ['drain', 'night'],
    namesRu: ['DRAIN & METABOLIC BOOST', 'NIGHT — RESET & HORMONE BALANCE'],
    namesKz: ['DRAIN & METABOLIC BOOST', 'NIGHT — RESET & HORMONE BALANCE'],
    icons: ['Droplets', 'Moon'],
    colors: ['from-blue-500 to-cyan-500', 'from-violet-500 to-purple-500'],
    labelRu: 'отёки + восстановление',
    labelKz: 'ісік + қалпына келтіру',
    timeRu: ['день: DRAIN', 'вечер: NIGHT'],
    timeKz: ['күндіз: DRAIN', 'кеш: NIGHT'],
    benefitRu: 'днём вывод, ночью восстановление',
    benefitKz: 'күндіз шығару, түнде қалпына келтіру',
  },
  {
    ids: ['balance', 'night'],
    namesRu: ['BALANCE — SUGAR & INSULIN SUPPORT', 'NIGHT — RESET & HORMONE BALANCE'],
    namesKz: ['BALANCE — SUGAR & INSULIN SUPPORT', 'NIGHT — RESET & HORMONE BALANCE'],
    icons: ['Scale', 'Moon'],
    colors: ['from-emerald-500 to-teal-500', 'from-violet-500 to-purple-500'],
    labelRu: 'сахар + гормоны',
    labelKz: 'қант + гормондар',
    timeRu: ['день: BALANCE', 'вечер: NIGHT'],
    timeKz: ['күндіз: BALANCE', 'кеш: NIGHT'],
    benefitRu: 'стабилизация + сон',
    benefitKz: 'тұрақтандыру + ұйқы',
  },
  {
    ids: ['skin', 'night'],
    namesRu: ['SKIN — CLEAR & RECOVERY BALANCE', 'NIGHT — RESET & HORMONE BALANCE'],
    namesKz: ['SKIN — CLEAR & RECOVERY BALANCE', 'NIGHT — RESET & HORMONE BALANCE'],
    icons: ['Sparkles', 'Moon'],
    colors: ['from-green-500 to-emerald-500', 'from-violet-500 to-purple-500'],
    labelRu: 'кожа + восстановление',
    labelKz: 'тері + қалпына келтіру',
    timeRu: ['день: SKIN', 'вечер: NIGHT'],
    timeKz: ['күндіз: SKIN', 'кеш: NIGHT'],
    benefitRu: 'очищение + регенерация',
    benefitKz: 'тазалау + регенерация',
  },
  {
    ids: ['recovery', 'night'],
    namesRu: ['RECOVERY — WEIGHT & ENERGY BALANCE', 'NIGHT — RESET & HORMONE BALANCE'],
    namesKz: ['RECOVERY — WEIGHT & ENERGY BALANCE', 'NIGHT — RESET & HORMONE BALANCE'],
    icons: ['Zap', 'Moon'],
    colors: ['from-amber-500 to-orange-500', 'from-violet-500 to-purple-500'],
    labelRu: 'энергия + восстановление',
    labelKz: 'энергия + қалпына келтіру',
    timeRu: ['день: RECOVERY', 'вечер: NIGHT'],
    timeKz: ['күндіз: RECOVERY', 'кеш: NIGHT'],
    benefitRu: 'восстановление ресурса',
    benefitKz: 'ресурсты қалпына келтіру',
  },
];

/* ══════════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════════ */
export function PhytoGuideSection() {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();
  const isRu = language !== 'kz';

  const [openCombo, setOpenCombo] = useState<number | null>(null);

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

  const brewingSteps = isRu ? brewingStepsRu : brewingStepsKz;
  const enhanceTips = isRu ? enhanceTipsRu : enhanceTipsKz;
  const schedule = isRu ? scheduleRu : scheduleKz;

  return (
    <section className="section-spacing section-gradient-reverse">
      <Container size="md">
        {/* ─── Header ─── */}
        <SectionTitle
          badge={t('phyto.badge')}
          title={t('phyto.title')}
          subtitle={t('phyto.subtitle')}
        />

        {/* ━━━━ HOW TO BREW ━━━━ */}
        <MotionDiv {...fadeInUp(0.05)} className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-md">
              <Thermometer className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-warm-900">
              {isRu ? 'Как правильно заваривать' : 'Қалай дұрыс тұндыру'}
            </h3>
          </div>

          <div className="space-y-3">
            {brewingSteps.map((step, i) => (
              <MotionDiv key={i} {...fadeInUp(0.05 + i * 0.04)} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary-100 text-secondary-600 flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </div>
                <p className="text-warm-600 text-sm leading-relaxed pt-1.5">{step}</p>
              </MotionDiv>
            ))}
          </div>
        </MotionDiv>

        {/* ── enhance & important ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <MotionDiv {...fadeInUp(0.1)}>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-warm-100 h-full">
              <h4 className="text-sm font-semibold text-warm-800 mb-3">
                {isRu ? 'Как усилить эффект' : 'Әсерді қалай күшейту'}
              </h4>
              <div className="space-y-3">
                {enhanceTips.map((tip, i) => (
                  <div key={i}>
                    <p className="text-secondary-600 font-medium text-sm">{tip.label}</p>
                    <p className="text-warm-500 text-sm">{tip.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </MotionDiv>
          <MotionDiv {...fadeInUp(0.12)}>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-warm-100 h-full">
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <h4 className="text-sm font-semibold text-warm-800">
                  {isRu ? 'Важно' : 'Маңызды'}
                </h4>
              </div>
              <ul className="space-y-1.5">
                {(isRu
                  ? ['не кипятить пакетик', 'не варить', 'не оставлять открытым (теряется часть эффекта)']
                  : ['пакетті қайнатпаңыз', 'пісірмеңіз', 'ашық қалдырмаңыз (әсердің бір бөлігі жоғалады)']
                ).map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-warm-600">
                    <span className="text-amber-500 mt-0.5">×</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </MotionDiv>
        </div>

        {/* ── how to drink ── */}
        <MotionDiv {...fadeInUp(0.14)} className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-md">
              <GlassWater className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-warm-900">
              {isRu ? 'Как пить' : 'Қалай ішу'}
            </h3>
          </div>
          <p className="text-warm-600 text-sm leading-relaxed ml-[52px]">
            {isRu
              ? 'Пить разделяя на 3–4 приёма в течение дня, по 200–300 мл за раз. Не выпивать весь объём сразу.'
              : 'Күні бойы 3–4 қабылдауға бөліп ішіңіз, бір ретте 200–300 мл. Бар көлемді бірден ішпеңіз.'}
          </p>
        </MotionDiv>

        {/* ── schedule per product ── */}
        <MotionDiv {...fadeInUp(0.16)} className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-md">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-warm-900">
              {isRu ? 'Когда пить' : 'Қашан ішу'}
            </h3>
          </div>

          <div className="space-y-2">
            {Object.entries(schedule).map(([name, time], i) => {
              const iconName = scheduleIcons[name];
              const color = scheduleColors[name];
              const Icon = iconMap[iconName];
              return (
                <MotionDiv key={name} {...fadeInUp(0.16 + i * 0.03)}>
                  <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-warm-100">
                    <div className={`flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`}>
                      {Icon && <Icon className="w-4.5 h-4.5 text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-warm-800 truncate">{name}</p>
                      <p className="text-xs text-warm-500">{time}</p>
                    </div>
                  </div>
                </MotionDiv>
              );
            })}
          </div>
        </MotionDiv>

        {/* ── general recommendations ── */}
        <MotionDiv {...fadeInUp(0.2)} className="mb-16">
          <div className="bg-gradient-to-br from-secondary-50/60 to-warm-100/30 rounded-2xl p-6 border border-secondary-100">
            <h4 className="text-sm font-semibold text-warm-900 mb-3">
              {isRu ? 'Общие рекомендации' : 'Жалпы ұсыныстар'}
            </h4>
            <ul className="space-y-1.5 mb-4">
              {(isRu
                ? [
                    '1 пакетик в день',
                    'Курс: 14–28 дней',
                    'Не превышать дозировку',
                    'Не более 2 пакетиков в день суммарно (даже если это разные виды)',
                  ]
                : [
                    'Күніне 1 пакет',
                    'Курс: 14–28 күн',
                    'Дозаны асырмаңыз',
                    'Күніне жиынтығында 2 пакеттен аспау керек (тіпті әртүрлі түрлері болса да)',
                  ]
              ).map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-warm-700">
                  <span className="text-secondary-500 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-secondary-100">
              <p className="text-secondary-600 font-medium text-sm">
                {isRu
                  ? 'Закрытая ёмкость + правильное время настаивания = максимальное извлечение полезных веществ. Постепенный приём в течение дня = лучший и стабильный результат.'
                  : 'Жабық ыдыс + дұрыс тұндыру уақыты = пайдалы заттарды максималды алу. Күні бойы біртіндеп қабылдау = ең жақсы және тұрақты нәтиже.'}
              </p>
            </div>
          </div>
        </MotionDiv>

        {/* ━━━━ COMBINATIONS ━━━━ */}
        <div className="mb-4">
          <SectionTitle
            badge={t('phyto.comboBadge')}
            title={t('phyto.comboTitle')}
            subtitle={t('phyto.comboSubtitle')}
          />
        </div>

        {/* Important: can't combine all at once */}
        <MotionDiv {...fadeInUp(0.22)} className="mb-8">
          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 text-center">
            <p className="text-amber-800 text-sm font-medium">
              {isRu
                ? 'Сочетать все сразу нельзя. Максимум — 2 вида одновременно (не более 2 пакетиков в день).'
                : 'Барлығын бірден біріктіруге болмайды. Максимум — бір уақытта 2 түр (күніне 2 пакеттен аспау керек).'}
            </p>
          </div>
        </MotionDiv>

        {/* Combo cards */}
        <div className="space-y-3">
          {combinations.map((combo, i) => {
            const isOpen = openCombo === i;
            const Icon1 = iconMap[combo.icons[0]];
            const Icon2 = iconMap[combo.icons[1]];

            return (
              <MotionDiv key={i} {...fadeInUp(0.24 + i * 0.04)}>
                <div
                  className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? 'shadow-md ring-1 ring-secondary-200'
                      : 'shadow-sm border border-warm-100 hover:shadow-md'
                  }`}
                >
                  <button
                    className="w-full text-left px-5 py-4 group cursor-pointer"
                    onClick={() => setOpenCombo(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      {/* Two icons */}
                      <div className="flex items-center -space-x-2">
                        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${combo.colors[0]} flex items-center justify-center shadow-sm z-10`}>
                          {Icon1 && <Icon1 className="w-4 h-4 text-white" />}
                        </div>
                        <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${combo.colors[1]} flex items-center justify-center shadow-sm`}>
                          {Icon2 && <Icon2 className="w-4 h-4 text-white" />}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-warm-900 group-hover:text-secondary-600 transition-colors">
                          {isRu ? combo.labelRu : combo.labelKz}
                        </p>
                        <p className="text-xs text-warm-400 truncate">
                          {combo.namesRu[0].split(' —')[0].split(' &')[0]} + {combo.namesRu[1].split(' —')[0].split(' &')[0]}
                        </p>
                      </div>

                      <div
                        className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                          isOpen
                            ? 'bg-secondary-100 text-secondary-600 rotate-180'
                            : 'bg-warm-100 text-warm-400'
                        }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-4 border-t border-warm-100 pt-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                          {combo.namesRu.map((name, j) => {
                            const CIcon = iconMap[combo.icons[j]];
                            return (
                              <div key={j} className="flex items-center gap-2 bg-warm-100/50 rounded-lg px-3 py-2">
                                <div className={`w-7 h-7 rounded-md bg-gradient-to-br ${combo.colors[j]} flex items-center justify-center`}>
                                  {CIcon && <CIcon className="w-3.5 h-3.5 text-white" />}
                                </div>
                                <div>
                                  <p className="text-xs font-semibold text-warm-800">{name}</p>
                                  <p className="text-xs text-warm-500">{isRu ? combo.timeRu[j] : combo.timeKz[j]}</p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <p className="text-secondary-600 text-sm font-medium">
                          {isRu ? combo.benefitRu : combo.benefitKz}
                        </p>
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
