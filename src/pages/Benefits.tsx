import { Hero } from '../components/sections/Hero';
import { BenefitsSection } from '../components/sections/BenefitsSection';
import { CTASection } from '../components/sections/CTASection';
import { useLanguage } from '../context/LanguageContext';

export function Benefits() {
  const { t } = useLanguage();

  return (
    <>
      <Hero
        title={t('benefits.title')}
        subtitle={t('benefits.badge')}
        description={t('benefits.subtitle')}
        showButtons={false}
        badge={t('benefits.badge')}
      />

      <BenefitsSection />

      <CTASection
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
      />
    </>
  );
}
