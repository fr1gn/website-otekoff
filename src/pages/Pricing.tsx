import { Hero } from '../components/sections/Hero';
import { PricingSection } from '../components/sections/PricingSection';
import { PhytoPricingSection } from '../components/sections/PhytoPricingSection';
import { FAQSection } from '../components/sections/FAQSection';
import { CTASection } from '../components/sections/CTASection';
import { Container } from '../components/layout/Container';
import { SectionTitle } from '../components/ui/SectionTitle';
import { useLanguage } from '../context/LanguageContext';

const pricingFaq = [
  {
    question: 'Как оформить заказ?',
    questionKz: 'Тапсырысты қалай рәсімдеуге болады?',
    answer: 'Напишите нам в WhatsApp, выберите подходящий пакет, и мы оформим заказ. Оплата производится после согласования деталей.',
    answerKz: 'Бізге WhatsApp-қа жазыңыз, қолайлы пакетті таңдаңыз, біз тапсырысты рәсімдейміз. Төлем мәліметтерді келіскеннен кейін жүргізіледі.',
  },
  {
    question: 'Какие способы оплаты доступны?',
    questionKz: 'Қандай төлем тәсілдері қолжетімді?',
    answer: 'Мы принимаем оплату переводом на карту и наличными при получении (для Астаны).',
    answerKz: 'Біз картаға аударым және қолма-қол төлем (Астана үшін) қабылдаймыз.',
  },
  {
    question: 'Есть ли скидки на большие заказы?',
    questionKz: 'Үлкен тапсырыстарға жеңілдіктер бар ма?',
    answer: 'Да, чем больше пакет вы выбираете, тем выгоднее цена за единицу. Посмотрите наши пакеты выше.',
    answerKz: 'Иә, неғұрлым үлкен пакет таңдасаңыз, бір бірліктің бағасы соғұрлым тиімді. Жоғарыдағы пакеттерімізді қараңыз.',
  },
];

export function Pricing() {
  const { language } = useLanguage();

  return (
    <>
      <Hero
        title={language === 'kz' ? 'Пакеттер мен бағалар' : 'Пакеты и цены'}
        subtitle={language === 'kz' ? 'Өз нұсқаңызды таңдаңыз' : 'Выберите свой вариант'}
        description={language === 'kz' ? 'Жасырын төлемсіз адал бағалар. Пакет неғұрлым үлкен — соғұрлым тиімді' : 'Честные цены без скрытых платежей. Чем больше пакет — тем выгоднее'}
        showButtons={false}
        badge={language === 'kz' ? 'Бағалар' : 'Цены'}
      />

      <PricingSection showTitle={false} />

      <PhytoPricingSection />

      {/* Additional Info */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-secondary-50/30">
        <Container>
          <SectionTitle
            title={language === 'kz' ? 'Құнына не кіреді' : 'Что входит в стоимость'}
            subtitle={language === 'kz' ? 'Жасырын төлемсіз ашық шарттар' : 'Прозрачные условия без скрытых платежей'}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary-100 flex items-center justify-center text-secondary-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{language === 'kz' ? 'Өнім' : 'Продукт'}</h3>
              <p className="text-slate-600 text-sm">{language === 'kz' ? 'Таңдалған мөлшерде сапалы өнім' : 'Качественный продукт в выбранном количестве'}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary-100 flex items-center justify-center text-secondary-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{language === 'kz' ? 'Кеңес' : 'Консультация'}</h3>
              <p className="text-slate-600 text-sm">{language === 'kz' ? 'WhatsApp-та тегін кеңес' : 'Бесплатная консультация в WhatsApp'}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary-100 flex items-center justify-center text-secondary-600">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{language === 'kz' ? 'Қолдау' : 'Поддержка'}</h3>
              <p className="text-slate-600 text-sm">{language === 'kz' ? 'Курс барысында көмек және сұрақтарға жауаптар' : 'Помощь и ответы на вопросы на протяжении курса'}</p>
            </div>
          </div>
        </Container>
      </section>

      <FAQSection items={pricingFaq} />

      <CTASection
        title={language === 'kz' ? 'Тапсырыс беруге дайынсыз ба?' : 'Готовы сделать заказ?'}
        subtitle={language === 'kz' ? 'Рәсімдеу үшін бізге WhatsApp-қа жазыңыз' : 'Напишите нам в WhatsApp для оформления'}
        variant="gradient"
      />
    </>
  );
}
