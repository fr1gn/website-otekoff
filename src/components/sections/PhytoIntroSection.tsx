import { motion } from 'framer-motion';
import { Droplets, Scale, Moon, Sparkles, Zap, ArrowRight, type LucideIcon } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';

const directions: {
  icon: LucideIcon;
  color: string;
  nameRu: string;
  nameKz: string;
  labelRu: string;
  labelKz: string;
}[] = [
  {
    icon: Droplets,
    color: 'from-blue-500 to-cyan-500',
    nameRu: 'DRAIN',
    nameKz: 'DRAIN',
    labelRu: 'Лимфа и метаболизм',
    labelKz: 'Лимфа және метаболизм',
  },
  {
    icon: Scale,
    color: 'from-emerald-500 to-teal-500',
    nameRu: 'BALANCE',
    nameKz: 'BALANCE',
    labelRu: 'Сахар и инсулин',
    labelKz: 'Қант және инсулин',
  },
  {
    icon: Moon,
    color: 'from-violet-500 to-purple-500',
    nameRu: 'NIGHT',
    nameKz: 'NIGHT',
    labelRu: 'Гормоны и сон',
    labelKz: 'Гормондар және ұйқы',
  },
  {
    icon: Sparkles,
    color: 'from-green-500 to-emerald-500',
    nameRu: 'SKIN',
    nameKz: 'SKIN',
    labelRu: 'Кожа и баланс',
    labelKz: 'Тері және баланс',
  },
  {
    icon: Zap,
    color: 'from-amber-500 to-orange-500',
    nameRu: 'RECOVERY',
    nameKz: 'RECOVERY',
    labelRu: 'Энергия и вес',
    labelKz: 'Энергия және салмақ',
  },
];

export function PhytoIntroSection() {
  const { shouldAnimate, duration, ease } = useOptimizedAnimation();
  const isMobile = useIsMobile();
  const { language, t } = useLanguage();
  const isRu = language !== 'kz';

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
    <section className="section-spacing bg-gradient-to-br from-secondary-50/50 via-white to-secondary-100/30">
      <Container size="md">
        {/* ─── Hook Title ─── */}
        <SectionTitle
          badge={t('phytoIntro.badge')}
          title={t('phytoIntro.title')}
          subtitle={t('phytoIntro.subtitle')}
        />

        {/* ─── What is it — clear explanation ─── */}
        <MotionDiv {...fadeInUp(0)}>
          <div className="relative rounded-2xl bg-white shadow-[0_4px_24px_rgba(12,140,233,0.08)] border border-secondary-100 p-6 md:p-8 mb-10">
            <div className="absolute -top-3 left-6">
              <span className="inline-block px-3 py-1 bg-secondary-500 text-white text-xs font-semibold rounded-full shadow-md">
                {isRu ? 'Что это?' : 'Бұл не?'}
              </span>
            </div>
            <div className="pt-2">
              <p className="text-warm-800 text-[15px] md:text-base leading-relaxed mb-4">
                {isRu
                  ? 'Функциональная фитосистема системного действия — это комплекс из 5 направлений (лимфа, сахар, гормоны, кожа и энергия), который создаёт условия для восстановления организма и запуска естественных процессов похудения и баланса.'
                  : 'Жүйелік әрекеттің функционалдық фитожүйесі — бұл 5 бағыттан тұратын кешен (лимфа, қант, гормондар, тері және энергия), ол ағзаны қалпына келтіру және арықтау мен баланстың табиғи процестерін іске қосу үшін жағдай жасайды.'}
              </p>
              <p className="text-secondary-600 font-medium text-sm">
                {isRu
                  ? 'Принимается внутрь в виде настоя: 1 фильтр-пакет заваривается в горячей воде и употребляется в течение дня или вечером в зависимости от назначения.'
                  : 'Ішке тұнба түрінде қабылданады: 1 сүзгі-пакет ыстық суда тұндырылады және тағайындалуына байланысты күні бойы немесе кешке ішіледі.'}
              </p>
            </div>
          </div>
        </MotionDiv>

        {/* ─── 5 Directions — visual grid ─── */}
        <MotionDiv {...fadeInUp(0.05)} className="mb-10">
          <h3 className="text-center text-sm font-semibold text-warm-500 uppercase tracking-wider mb-5">
            {isRu ? '5 направлений системы' : 'Жүйенің 5 бағыты'}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {directions.map((dir, i) => {
              const Icon = dir.icon;
              return (
                <MotionDiv key={i} {...fadeInUp(0.05 + i * 0.04)}>
                  <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-warm-100 hover:shadow-md hover:border-secondary-200 transition-all">
                    <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${dir.color} flex items-center justify-center shadow-md mb-3`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-sm font-bold text-warm-900 mb-0.5">{isRu ? dir.nameRu : dir.nameKz}</p>
                    <p className="text-xs text-warm-500">{isRu ? dir.labelRu : dir.labelKz}</p>
                  </div>
                </MotionDiv>
              );
            })}
          </div>
        </MotionDiv>

        {/* ─── Why combine ─── */}
        <MotionDiv {...fadeInUp(0.1)}>
          <div className="rounded-2xl bg-gradient-to-br from-secondary-50/60 to-warm-100/30 border border-secondary-100 p-6 md:p-8 mb-8">
            <h3 className="text-lg font-bold text-warm-900 mb-4 text-center">
              {isRu ? 'Зачем нужен комплексный подход?' : 'Неге кешенді тәсіл қажет?'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(isRu
                ? [
                    { title: 'Соли OtekOFF', desc: 'работают снаружи — через кожу, тепло и минеральную среду' },
                    { title: 'Фитосистема', desc: 'работает изнутри — через травяной настой, поддерживая обмен веществ и восстановление' },
                  ]
                : [
                    { title: 'OtekOFF тұздары', desc: 'сырттан жұмыс істейді — тері, жылылық және минералды орта арқылы' },
                    { title: 'Фитожүйе', desc: 'ішінен жұмыс істейді — шөп тұнбасы арқылы зат алмасу мен қалпына келтіруді қолдайды' },
                  ]
              ).map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary-100 text-secondary-600 flex items-center justify-center mt-0.5">
                    <span className="text-sm font-bold">{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-warm-800">{item.title}</p>
                    <p className="text-sm text-warm-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 text-secondary-600">
              <ArrowRight className="w-4 h-4" />
              <p className="text-sm font-semibold">
                {isRu
                  ? 'Вместе = снаружи + изнутри = максимальный результат'
                  : 'Бірге = сырттан + ішінен = максималды нәтиже'}
              </p>
            </div>
          </div>
        </MotionDiv>

        {/* ─── CTA ─── */}
        <MotionDiv {...fadeInUp(0.15)} className="text-center">
          <p className="text-warm-500 text-sm mb-4">
            {isRu
              ? 'Ниже — подробно о каждом направлении, инструкция и схемы сочетания'
              : 'Төменде — әр бағыт туралы толық, нұсқаулық және үйлестіру сұлбалары'}
          </p>
          <Button
            variant="whatsapp"
            size="md"
            href={getWhatsAppUrl(language)}
            icon={
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
            }
          >
            {isRu ? 'Подобрать схему в WhatsApp' : 'WhatsApp-та сұлба таңдау'}
          </Button>
        </MotionDiv>
      </Container>
    </section>
  );
}
