import { motion } from 'framer-motion';
import {
  Leaf, Flame, TrendingUp, CalendarCheck, BadgePercent, Sparkles,
} from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';

/* ──────────────── tariff data ──────────────── */

interface Tariff {
  labelRu: string;
  labelKz: string;
  duration: number;
  variants: {
    tagRu: string | null;
    tagKz: string | null;
    nameRu: string;
    nameKz: string;
    courses: number;
    daysLabel: string;
    price: string;
    oldPrice?: string;
    saving?: string;
    perksRu: string[];
    perksKz: string[];
    popular?: boolean;
  }[];
}

const tariffs: Tariff[] = [
  {
    labelRu: '14 ДНЕЙ (СТАРТ)',
    labelKz: '14 КҮН (СТАРТ)',
    duration: 14,
    variants: [
      {
        tagRu: null,
        tagKz: null,
        nameRu: 'Вариант 1 — 1 курс',
        nameKz: 'Нұсқа 1 — 1 курс',
        courses: 1,
        daysLabel: '14',
        price: '8 900',
        perksRu: [],
        perksKz: [],
      },
      {
        tagRu: 'Выгодный выбор',
        tagKz: 'Тиімді таңдау',
        nameRu: 'Вариант 2 — 2 курса',
        nameKz: 'Нұсқа 2 — 2 курс',
        courses: 2,
        daysLabel: '14 + 14',
        price: '15 900',
        oldPrice: '17 800',
        saving: '1 900',
        perksRu: ['Самый популярный выбор', 'Уже даёт ощутимый результат'],
        perksKz: ['Ең танымал таңдау', 'Нәтижені сезінесіз'],
        popular: true,
      },
    ],
  },
  {
    labelRu: '28 ДНЕЙ (ПОЛНЫЙ КУРС)',
    labelKz: '28 КҮН (ТОЛЫҚ КУРС)',
    duration: 28,
    variants: [
      {
        tagRu: null,
        tagKz: null,
        nameRu: 'Вариант 1 — 1 курс',
        nameKz: 'Нұсқа 1 — 1 курс',
        courses: 1,
        daysLabel: '28',
        price: '15 900',
        perksRu: [],
        perksKz: [],
      },
      {
        tagRu: 'Максимальный результат',
        tagKz: 'Максималды нәтиже',
        nameRu: 'Вариант 2 — 2 курса',
        nameKz: 'Нұсқа 2 — 2 курс',
        courses: 2,
        daysLabel: '28 + 28',
        price: '28 900',
        oldPrice: '31 800',
        saving: '2 900',
        perksRu: ['Закрепление результата', 'Глубокое восстановление организма'],
        perksKz: ['Нәтижені бекіту', 'Ағзаны терең қалпына келтіру'],
        popular: true,
      },
    ],
  },
];

/* ──────────────── component ──────────────── */

interface PhytoPricingSectionProps {
  showTitle?: boolean;
}

export function PhytoPricingSection({ showTitle = true }: PhytoPricingSectionProps) {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language } = useLanguage();
  const isRu = language === 'ru';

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
    <section className="section-spacing section-gradient">
      <Container size="md">
        {showTitle && (
          <SectionTitle
            badge={isRu ? 'Тарифы фитосистемы' : 'Фитожүйе тарифтері'}
            title={isRu ? 'Курсы фитосистемы' : 'Фитожүйе курстары'}
            subtitle={isRu ? 'Выберите продолжительность и количество курсов' : 'Ұзақтығы мен курс санын таңдаңыз'}
          />
        )}

        {/* ── Tariff groups ── */}
        <div className="space-y-8">
          {tariffs.map((tariff, tIdx) => (
            <MotionDiv key={tIdx} {...fadeInUp(tIdx * 0.1)}>
              {/* Duration header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${
                  tariff.duration === 14
                    ? 'bg-gradient-to-br from-emerald-400 to-emerald-600'
                    : 'bg-gradient-to-br from-violet-500 to-purple-600'
                }`}>
                  {tariff.duration === 14
                    ? <TrendingUp className="w-5 h-5 text-white" />
                    : <Sparkles className="w-5 h-5 text-white" />
                  }
                </div>
                <h3 className="text-lg font-bold text-warm-900">
                  {isRu ? tariff.labelRu : tariff.labelKz}
                </h3>
              </div>

              {/* Variant cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tariff.variants.map((v, vIdx) => {
                  const tag = isRu ? v.tagRu : v.tagKz;
                  const perks = isRu ? v.perksRu : v.perksKz;

                  return (
                    <MotionDiv
                      key={vIdx}
                      {...fadeInUp(tIdx * 0.1 + vIdx * 0.08)}
                    >
                      <div
                        className={`relative h-full rounded-2xl p-6 flex flex-col ${
                          v.popular
                            ? 'bg-white border-2 border-secondary-400 shadow-[0_8px_32px_rgba(12,140,233,0.12)]'
                            : 'bg-white shadow-sm border border-warm-100 hover:shadow-md hover:border-warm-200 transition-all'
                        }`}
                      >
                        {/* Popular/Fire tag */}
                        {tag && (
                          <div className="absolute -top-3.5 left-5">
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full shadow-lg">
                              <Flame className="w-3.5 h-3.5" />
                              {tag}
                            </span>
                          </div>
                        )}

                        <div className={tag ? 'pt-2' : ''}>
                          {/* Name */}
                          <p className="text-sm font-medium text-warm-500 mb-3">
                            {isRu ? v.nameRu : v.nameKz}
                          </p>

                          {/* Duration pill */}
                          <div className="flex items-center gap-2 mb-4">
                            <CalendarCheck className="w-4 h-4 text-secondary-500" />
                            <span className="text-sm text-warm-600">
                              {v.daysLabel} {isRu ? 'дней' : 'күн'}
                            </span>
                          </div>

                          {/* Price block */}
                          <div className="mb-4">
                            <div className="flex items-baseline gap-2">
                              <span className={`text-3xl font-extrabold ${v.popular ? 'text-secondary-600' : 'text-warm-900'}`}>
                                {v.price}
                              </span>
                              <span className="text-warm-500 font-medium">₸</span>
                            </div>
                            {v.oldPrice && (
                              <div className="flex items-center gap-3 mt-1.5">
                                <span className="text-sm text-warm-400 line-through">{v.oldPrice} ₸</span>
                                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                  <BadgePercent className="w-3 h-3" />
                                  −{v.saving} ₸
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Perks */}
                          {perks.length > 0 && (
                            <div className="space-y-2 mb-5">
                              {perks.map((perk, pIdx) => (
                                <div key={pIdx} className="flex items-center gap-2">
                                  <div className="w-5 h-5 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-3 h-3 text-secondary-600" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                  </div>
                                  <span className="text-sm text-warm-700">{perk}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* CTA */}
                        <div className="mt-auto pt-2">
                          <Button
                            variant={v.popular ? 'primary' : 'outline'}
                            size="md"
                            className="w-full"
                            href={getWhatsAppUrl(language)}
                          >
                            {isRu ? 'Заказать курс' : 'Курсқа тапсырыс'}
                          </Button>
                        </div>
                      </div>
                    </MotionDiv>
                  );
                })}
              </div>
            </MotionDiv>
          ))}
        </div>

        {/* ── Bottom motivational block ── */}
        <MotionDiv {...fadeInUp(0.3)} className="mt-10">
          <div className="bg-gradient-to-br from-secondary-50/80 via-white to-secondary-100/40 rounded-2xl p-6 md:p-8 border border-secondary-100 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary-400 to-secondary-600 flex items-center justify-center shadow-md">
                <Leaf className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-warm-800 font-semibold text-base md:text-lg mb-2">
              {isRu
                ? 'Лучший результат — при прохождении полного курса и соблюдении регулярности.'
                : 'Ең жақсы нәтиже — толық курсты өтіп, жүйелілікті сақтағанда.'}
            </p>
            <p className="text-secondary-600 font-medium text-sm">
              {isRu
                ? '1 курс — запуск, 2 курса — закрепление и результат'
                : '1 курс — іске қосу, 2 курс — бекіту және нәтиже'}
            </p>
          </div>
        </MotionDiv>
      </Container>
    </section>
  );
}
