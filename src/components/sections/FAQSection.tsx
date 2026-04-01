import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../layout/Container';
import { SectionTitle } from '../ui/SectionTitle';
import { useOptimizedAnimation, useIsMobile } from '../../hooks/useReducedMotion';

interface FAQItem {
  question: string;
  answer: string;
}

const defaultFaqItems: FAQItem[] = [
  {
    question: 'Как происходит доставка?',
    answer: 'Доставка осуществляется по всему Казахстану. После оформления заказа через WhatsApp мы согласовываем удобный способ и сроки доставки. В Астане возможна курьерская доставка.',
  },
  {
    question: 'Сколько длится курс?',
    answer: 'Длительность курса зависит от индивидуальных особенностей и целей. Обычно рекомендуем начать с пакета из 6 штук для оценки эффекта. Подробнее расскажем на консультации.',
  },
  {
    question: 'Как выбрать подходящий вариант?',
    answer: 'Напишите нам в WhatsApp, и мы поможем подобрать оптимальный вариант под ваши потребности и цели. Консультация бесплатная.',
  },
  {
    question: 'Как проходит консультация?',
    answer: 'Консультация проходит в WhatsApp. Мы зададим несколько вопросов, чтобы понять ваши потребности, и порекомендуем подходящий вариант. Это занимает 5-10 минут.',
  },
  {
    question: 'Можно ли узнать подробности в WhatsApp?',
    answer: 'Да, мы с удовольствием ответим на все вопросы в WhatsApp. Напишите нам, и мы подробно расскажем о продукте, способах применения и ценах.',
  },
  {
    question: 'Как быстро мне ответят?',
    answer: 'Обычно мы отвечаем в течение 15-30 минут в рабочее время (с 9:00 до 21:00). В нерабочее время ответим на следующий день утром.',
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

  const displayItems = limit ? items.slice(0, limit) : items;

  const fadeInUp = (delay: number) =>
    !shouldAnimate
      ? {}
      : {
          initial: { opacity: 0, y: isMobile ? 8 : 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: isMobile ? '-30px' : '-40px' },
          transition: { duration, delay: isMobile ? delay * 0.4 : delay, ease },
        };

  const MotionDiv = !shouldAnimate ? 'div' : motion.div;

  return (
    <section className="section-spacing section-gradient-reverse">
      <Container size="md">
        {showTitle && (
          <SectionTitle
            badge="FAQ"
            title="Часто задаваемые вопросы"
            subtitle="Ответы на популярные вопросы о нашем продукте"
          />
        )}

        <div className="space-y-3">
          {displayItems.map((item, index) => (
            <MotionDiv key={index} {...fadeInUp(index * 0.05)}>
              <div
                className={`bg-white rounded-xl overflow-hidden transition-shadow ${
                  openIndex === index ? 'shadow-md' : 'shadow-sm hover:shadow-md'
                }`}
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left group"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="font-medium text-warm-900 pr-4 text-[15px] md:text-base leading-snug group-hover:text-secondary-600 transition-colors">
                    {item.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      openIndex === index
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

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: 'auto',
                        opacity: 1,
                        transition: {
                          height: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
                          opacity: { duration: 0.25, delay: 0.05 },
                        },
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: {
                          height: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
                          opacity: { duration: 0.15 },
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-warm-600 text-[15px] leading-relaxed border-t border-warm-100 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </MotionDiv>
          ))}
        </div>
      </Container>
    </section>
  );
}
