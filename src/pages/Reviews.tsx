import { Hero } from '../components/sections/Hero';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { CTASection } from '../components/sections/CTASection';
import { useLanguage } from '../context/LanguageContext';

export function Reviews() {
  const { t } = useLanguage();

  return (
    <>
      <Hero
        title={t('reviews.title')}
        subtitle={t('reviews.badge')}
        description={t('reviews.subtitle')}
        showButtons={false}
        badge={t('reviews.badge')}
      />

      <ReviewsSection />

      <CTASection
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
      />
    </>
  );
}
