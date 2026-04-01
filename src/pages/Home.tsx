import { Hero } from '../components/sections/Hero';
import { Features } from '../components/sections/Features';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { PricingSection } from '../components/sections/PricingSection';
import { TrustSection } from '../components/sections/TrustSection';
import { BecomeModelSection } from '../components/sections/BecomeModelSection';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';

export function Home() {
  return (
    <>
      <Hero
        title="Освободите тело от отёков"
        subtitle="Мягко. Натурально."
        description="Консультация и подбор подходящего варианта через WhatsApp"
      />
      <Features />
      <HowItWorksSection />
      <PricingSection />
      <TrustSection />
      <BecomeModelSection />
      <FAQSection limit={4} />
      <CTASection
        title="Получите консультацию в WhatsApp"
        subtitle="Мы подберем подходящий вариант под вас"
      />
    </>
  );
}
