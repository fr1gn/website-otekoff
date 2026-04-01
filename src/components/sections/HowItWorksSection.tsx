import { motion } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const steps = [
  {
    number: '01',
    title: 'Напишите в WhatsApp',
    description: 'Отправьте сообщение и расскажите о своих потребностях',
  },
  {
    number: '02',
    title: 'Получите консультацию',
    description: 'Ответим на все вопросы и расскажем о продукте подробнее',
  },
  {
    number: '03',
    title: 'Оформите заказ',
    description: 'Рекомендуем оптимальный пакет и оформляем заказ',
  },
];

interface HowItWorksSectionProps {
  showTitle?: boolean;
}

export function HowItWorksSection({ showTitle = true }: HowItWorksSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeInUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-80px' },
          transition: { duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] as const },
        };

  const MotionDiv = prefersReducedMotion ? 'div' : motion.div;

  return (
    <section className="section-spacing section-white">
      <Container>
        {showTitle && (
          <SectionTitle
            badge="Как это работает"
            title="Три простых шага"
            subtitle="От первого сообщения до результата"
          />
        )}

        <div className="relative">
          {/* Timeline connector - desktop only */}
          <div className="hidden md:block absolute top-[60px] left-[calc(16.67%+40px)] right-[calc(16.67%+40px)] h-[2px] bg-gradient-to-r from-primary-200 via-accent-200 to-primary-200" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <MotionDiv
                key={index}
                {...fadeInUp(index * 0.15)}
                className="relative"
              >
                <div className="card-premium p-6 md:p-8 text-center h-full">
                  {/* Step number */}
                  <div className="relative inline-flex mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-white">{step.number}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-warm-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-warm-500 text-[15px] leading-relaxed">
                    {step.description}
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
