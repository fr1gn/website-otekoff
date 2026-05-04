import { Container } from '../components/layout/Container';
import { Hero } from '../components/sections/Hero';
import { TrustSection } from '../components/sections/TrustSection';
import { CTASection } from '../components/sections/CTASection';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';
import { useLanguage } from '../context/LanguageContext';

const productFeatures = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    titleRu: '84 микро- и макроэлемента',
    titleKz: '84 микро- және макроэлемент',
    descRu: 'Богатый минеральный состав, созданный природой',
    descKz: 'Табиғат жасаған бай минералды құрам',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    titleRu: 'Безопасный и натуральный',
    titleKz: 'Қауіпсіз және табиғи',
    descRu: 'Без химических добавок — только соли и травы',
    descKz: 'Химиялық қоспасыз — тек тұздар мен шөптер',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    titleRu: 'Два способа применения',
    titleKz: 'Екі қолдану тәсілі',
    descRu: 'Удобно и в ванне, и в душе с тазиком',
    descKz: 'Ваннада да, тазикпен душта да ыңғайлы',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
    titleRu: 'Домашний SPA-ритуал',
    titleKz: 'Үйдегі SPA ғұрпы',
    descRu: 'Процедура прямо у вас дома, без походов в центры',
    descKz: 'Рәсім үйіңізде, орталықтарға бармай-ақ',
  },
];

export function AboutProduct() {
  const { language, t } = useLanguage();

  return (
    <>
      <Hero
        title={language === 'kz' ? 'Өнім туралы' : 'О продукте'}
        subtitle="OtekOFF"
        description={language === 'kz'
          ? 'Ванна мен душқа арналған минералды тұз кешені — ісікке, ауырлыққа және шаршауға қарсы үйде күтім'
          : 'Минеральный солевой комплекс для ванны и душа — домашний уход против отёков, тяжести и усталости'}
        showButtons={false}
        badge={language === 'kz' ? 'Өнім туралы' : 'О продукте'}
      />

      {/* Product Description */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title={language === 'kz' ? 'OtekOFF дегеніміз не?' : 'Что такое OtekOFF?'}
                subtitle={language === 'kz'
                  ? 'Ваннаға және душқа арналған табиғи минералды кешен'
                  : 'Натуральный минеральный комплекс для ванны и душа'}
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                {language === 'kz' ? (
                  <>
                    <p>
                      OtekOFF — бұл ванна мен душқа арналған табиғи минералды кешен.
                      Негізінде — 84 витаминді-минералды кешені бар табиғи тұз.
                      Сонымен қатар фитокомпонент (шөптер жиынтығы) қолданылады.
                    </p>
                    <p>
                      Әсер тері арқылы жүреді — бұл дененің ең үлкен шығару мүшесі.
                      Барлық элементтер су-тұз балансына, жүйке жүйесінің жұмысына,
                      бұлшықеттерді босатуға, зат алмасуға және қалпына келтіру процестеріне қатысады.
                    </p>
                    <p>
                      Бұл дәрі-дәрмек емес — бұл жылылық, тері мен циркуляция арқылы
                      ағзаның табиғи процестерін іске қосу құралы. Сұйықтық тоқырауы кеткенде,
                      циркуляция қалыпқа келгенде, зат алмасу мен ұйқы жақсарады — ағза
                      гормондарды дұрыс өндіре бастайды, энергия артады, салмақ азаяды.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      OtekOFF — это натуральный минеральный комплекс для ванны и душа.
                      В основе — натуральная соль с 84 витаминно-минеральным комплексом.
                      Также используется фитокомпонент (травяной сбор).
                    </p>
                    <p>
                      Воздействие идёт через кожу — это самый большой выделительный орган тела.
                      Все элементы участвуют в водно-солевом балансе, работе нервной системы,
                      мышечном расслаблении, обмене веществ и восстановительных процессах.
                    </p>
                    <p>
                      Это не лекарственное средство — это инструмент для запуска
                      естественных процессов организма через тепло, кожу и циркуляцию.
                      Когда уходит застой жидкости, нормализуется циркуляция, улучшается
                      метаболизм и сон — организм начинает правильно вырабатывать гормоны,
                      повышается энергия, снижается вес, улучшается состояние кожи и общее самочувствие.
                    </p>
                  </>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-secondary-100 to-secondary-50 rounded-3xl flex items-center justify-center">
                <div className="w-64 h-64 bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 flex items-center justify-center">
                  <img
                    src="/product.png"
                    alt="Продукт OtekOFF"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product Features */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-secondary-50/30">
        <Container>
          <SectionTitle
            badge={language === 'kz' ? 'Артықшылықтар' : 'Преимущества'}
            title={language === 'kz' ? 'Неге OtekOFF?' : 'Почему OtekOFF?'}
            subtitle={language === 'kz'
              ? 'Біздің өнімнің негізгі ерекшеліктері'
              : 'Ключевые особенности нашего продукта'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productFeatures.map((feature, index) => (
              <Card key={index} hoverable className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary-100 flex items-center justify-center text-secondary-600">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'kz' ? feature.titleKz : feature.titleRu}
                </h3>
                <p className="text-slate-600 text-sm">
                  {language === 'kz' ? feature.descKz : feature.descRu}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How to Use */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-video bg-gradient-to-br from-secondary-50 to-white rounded-3xl flex items-center justify-center border border-secondary-100">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary-100 flex items-center justify-center">
                    <svg className="w-10 h-10 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <p className="text-slate-600">
                    {language === 'kz' ? 'Үйде ыңғайлы қолдану' : 'Удобное использование дома'}
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionTitle
                title={language === 'kz' ? 'Қолдану ыңғайлылығы' : 'Удобство использования'}
                subtitle={language === 'kz'
                  ? 'Ванна немесе душ — өзіңізге ыңғайлысын таңдаңыз'
                  : 'Ванна или душ — выберите удобный для вас способ'}
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                {language === 'kz' ? (
                  <>
                    <p>
                      Ваннаңыз болмаса да — рәсімді тазикпен душта жасай аласыз.
                      Толық нұсқаулық жиынтықпен бірге келеді.
                    </p>
                    <p>
                      Рәсім шамамен 1 сағат алады. Жылылық, минералды құрам және тыныштық
                      бірге SPA-сезім жасайды. Одан кейін жылы киініп демалу маңызды.
                    </p>
                    <p>
                      WhatsApp кеңесінде сізге дәл қолдану тәсілін таңдауға көмектесеміз.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Даже если нет ванны — процедуру можно провести в душе с тазиком.
                      Подробная инструкция идёт в комплекте.
                    </p>
                    <p>
                      Процедура занимает около часа. Тепло, минеральный состав и спокойствие
                      создают ощущение настоящего SPA. После важно тепло одеться и отдохнуть.
                    </p>
                    <p>
                      На консультации в WhatsApp поможем выбрать подходящий именно вам способ.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <TrustSection />

      <CTASection
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
      />
    </>
  );
}
