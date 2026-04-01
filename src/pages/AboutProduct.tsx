import { Container } from '../components/layout/Container';
import { Hero } from '../components/sections/Hero';
import { TrustSection } from '../components/sections/TrustSection';
import { CTASection } from '../components/sections/CTASection';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';

const productFeatures = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: 'Натуральный состав',
    description: 'Только проверенные природные ингредиенты без химических добавок',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Безопасность',
    description: 'Мягкое воздействие без побочных эффектов',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Удобство применения',
    description: 'Простое использование в домашних условиях',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Быстрый результат',
    description: 'Заметный эффект уже после первых применений',
  },
];

export function AboutProduct() {
  return (
    <>
      <Hero
        title="О продукте"
        subtitle="OtekOFF"
        description="Натуральное средство для борьбы с отёчностью, созданное с заботой о вашем здоровье"
        showButtons={false}
        badge="О нас"
      />

      {/* Product Description */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title="Что такое OtekOFF?"
                subtitle="Современный подход к борьбе с отёчностью"
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                <p>
                  OtekOFF — это натуральный продукт, созданный для мягкого и эффективного
                  снижения отёчности тела. Мы используем только проверенные природные
                  компоненты, которые помогают организму естественным образом выводить
                  лишнюю жидкость.
                </p>
                <p>
                  Наш продукт разработан специалистами и производится в Казахстане,
                  в Астане, с соблюдением всех стандартов качества и безопасности.
                </p>
                <p>
                  Удобная форма применения позволяет использовать продукт в домашних
                  условиях, без необходимости посещения специализированных центров.
                </p>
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
            badge="Преимущества"
            title="Почему OtekOFF?"
            subtitle="Ключевые особенности нашего продукта"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productFeatures.map((feature, index) => (
              <Card key={index} hoverable className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-secondary-100 flex items-center justify-center text-secondary-600">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm">
                  {feature.description}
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
                  <p className="text-slate-600">Удобное использование дома</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionTitle
                title="Удобство использования"
                subtitle="Простое применение в домашних условиях"
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                <p>
                  Продукт разработан так, чтобы его использование было максимально
                  простым и комфортным. Вам не нужно посещать специализированные
                  центры или процедурные кабинеты.
                </p>
                <p>
                  Всё, что нужно, — следовать рекомендациям, которые мы подробно
                  расскажем во время консультации в WhatsApp.
                </p>
                <p>
                  Наши специалисты помогут подобрать оптимальный вариант использования
                  именно для вас.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <TrustSection />

      <CTASection
        title="Узнайте больше о продукте"
        subtitle="Напишите нам в WhatsApp для бесплатной консультации"
      />
    </>
  );
}
