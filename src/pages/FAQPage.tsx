import { Hero } from '../components/sections/Hero';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';

export function FAQPage() {
  return (
    <>
      <Hero
        title="Часто задаваемые вопросы"
        subtitle="FAQ"
        description="Ответы на самые популярные вопросы о нашем продукте и сервисе"
        showButtons={false}
        badge="Помощь"
      />

      <FAQSection showTitle={false} />

      <CTASection
        title="Не нашли ответ на свой вопрос?"
        subtitle="Напишите нам в WhatsApp — мы с радостью поможем"
        variant="gradient"
      />
    </>
  );
}
