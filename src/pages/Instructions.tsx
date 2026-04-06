import { Hero } from '../components/sections/Hero';
import { InstructionSection } from '../components/sections/InstructionSection';
import { CTASection } from '../components/sections/CTASection';
import { useLanguage } from '../context/LanguageContext';

export function Instructions() {
  const { t } = useLanguage();

  return (
    <>
      <Hero
        title={t('instruction.title')}
        subtitle={t('instruction.badge')}
        description={t('instruction.subtitle')}
        showButtons={false}
        badge={t('instruction.badge')}
      />

      <InstructionSection />

      <CTASection
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
      />
    </>
  );
}
