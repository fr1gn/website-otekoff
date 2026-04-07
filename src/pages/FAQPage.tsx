import { Hero } from '../components/sections/Hero';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';
import { useLanguage } from '../context/LanguageContext';

export function FAQPage() {
  const { language } = useLanguage();

  return (
    <>
      <Hero
        title={language === 'kz' ? 'Жиі қойылатын сұрақтар' : 'Часто задаваемые вопросы'}
        subtitle="FAQ"
        description={language === 'kz' ? 'Өнім, процедура және үйде күтім туралы танымал сұрақтарға жауаптар' : 'Ответы на популярные вопросы о продукте, процедуре и домашнем уходе'}
        showButtons={false}
        badge={language === 'kz' ? 'Көмек' : 'Помощь'}
      />

      <FAQSection showTitle={false} />

      <CTASection
        title={language === 'kz' ? 'Сұрағыңызға жауап таппадыңыз ба?' : 'Не нашли ответ на свой вопрос?'}
        subtitle={language === 'kz' ? 'Бізге WhatsApp-қа жазыңыз — қуана көмектесеміз' : 'Напишите нам в WhatsApp — мы с радостью поможем'}
        variant="gradient"
      />
    </>
  );
}
