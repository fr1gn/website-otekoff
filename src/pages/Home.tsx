import { Hero } from '../components/sections/Hero';
import { Features } from '../components/sections/Features';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { BenefitsSection } from '../components/sections/BenefitsSection';
import { InstructionSection } from '../components/sections/InstructionSection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { PricingSection } from '../components/sections/PricingSection';
import { TrustSection } from '../components/sections/TrustSection';
import { BecomeModelSection } from '../components/sections/BecomeModelSection';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';
import { useLanguage } from '../context/LanguageContext';

export function Home() {
  const { t } = useLanguage();

  return (
    <>
      <Hero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        description={t('hero.description')}
      />
      <Features />
      <CTASection
        title={t('midcta.title')}
        subtitle={t('midcta.subtitle')}
        variant="gradient"
      />
      <HowItWorksSection />
      <BenefitsSection />
      <InstructionSection />
      <CTASection
        title={t('midcta.title')}
        subtitle={t('midcta.subtitle')}
        variant="gradient"
      />
      <ReviewsSection />
      <PricingSection />
      <TrustSection />
      <BecomeModelSection />
      <FAQSection limit={4} />
      <CTASection
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
      />
    </>
  );
}
