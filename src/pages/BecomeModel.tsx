import { Hero } from '../components/sections/Hero';
import { CTASection } from '../components/sections/CTASection';
import { Container } from '../components/layout/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';
import { useLanguage } from '../context/LanguageContext';

export function BecomeModel() {
  const { language } = useLanguage();

  const benefits = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      titleRu: 'Бесплатное тестирование',
      titleKz: 'Тегін тестілеу',
      descRu: 'Возможность попробовать продукт без обязательств',
      descKz: 'Міндеттемесіз өнімді сынап көру мүмкіндігі',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      titleRu: 'Персональное сопровождение',
      titleKz: 'Жеке сүйемелдеу',
      descRu: 'Индивидуальный подход и постоянная поддержка',
      descKz: 'Жеке тәсіл және тұрақты қолдау',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      titleRu: 'Обратная связь',
      titleKz: 'Кері байланыс',
      descRu: 'Ваш опыт поможет улучшить продукт',
      descKz: 'Сіздің тәжірибеңіз өнімді жақсартуға көмектеседі',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      titleRu: 'Особые условия',
      titleKz: 'Ерекше шарттар',
      descRu: 'Эксклюзивные предложения для участников',
      descKz: 'Қатысушыларға арналған эксклюзивті ұсыныстар',
    },
  ];

  const requirements = language === 'kz'
    ? [
        'Өзіне күтім жасауға және денсаулыққа қызығушылық',
        'Ұсыныстарды орындауға дайындық',
        'Адал кері байланыс бөлісу мүмкіндігі',
        'Қазақстанда тұру',
      ]
    : [
        'Интерес к уходу за собой и заботе о здоровье',
        'Готовность следовать рекомендациям',
        'Возможность поделиться честной обратной связью',
        'Проживание в Казахстане',
      ];

  return (
    <>
      <Hero
        title={language === 'kz' ? 'Модель болыңыз' : 'Станьте моделью'}
        subtitle="OtekOFF"
        description={language === 'kz' ? 'WhatsApp арқылы қатысу толықтамалары мен шарттарын алыңыз' : 'Получите подробности и условия участия через WhatsApp'}
        showButtons={false}
        badge={language === 'kz' ? 'Ерекше ұсыныс' : 'Особое предложение'}
      />

      {/* What is it */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                title={language === 'kz' ? 'Модель болу нені білдіреді?' : 'Что значит стать моделью?'}
                subtitle={language === 'kz' ? 'Өнімді сынап көрудің бірегей мүмкіндігі' : 'Уникальная возможность протестировать продукт'}
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                {language === 'kz' ? (
                  <>
                    <p>«Модель болу» бағдарламасы — бұл біздің өнімімізді ерекше шарттармен сынап көріп, өз тәжірибеңізбен бөлісу мүмкіндігі.</p>
                    <p>Біз өнімді сынап көріп, адал кері байланыс бергісі келетін адамдарды іздейміз. Бұл бізге жақсаруға көмектеседі, ал сізге — өнімді ерекше шарттармен алуға.</p>
                    <p className="font-medium text-secondary-600">Орындар саны шектеулі. Шарттар WhatsApp-та нақтыланады.</p>
                  </>
                ) : (
                  <>
                    <p>Программа «Стать моделью» — это возможность протестировать наш продукт на особых условиях и поделиться своим опытом.</p>
                    <p>Мы ищем людей, которым интересно попробовать продукт и дать честную обратную связь. Это поможет нам становиться лучше, а вам — получить продукт на специальных условиях.</p>
                    <p className="font-medium text-secondary-600">Количество мест ограничено. Условия уточняются в WhatsApp.</p>
                  </>
                )}
              </div>
            </div>
            <div className="relative">
              <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                <div className="text-center py-8">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-secondary-500/20 flex items-center justify-center">
                    <svg className="w-10 h-10 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{language === 'kz' ? 'Ерекше шарттар' : 'Особые условия'}</h3>
                  <p className="text-slate-400 mb-6">{language === 'kz' ? 'Таңдалған қатысушылар үшін' : 'Для отобранных участников'}</p>
                  <Button
                    variant="whatsapp"
                    size="lg"
                    href="https://wa.me/77082686979"
                    icon={
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    }
                  >
                    {language === 'kz' ? 'Шарттарды білу' : 'Узнать условия'}
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-secondary-50/30">
        <Container>
          <SectionTitle
            badge={language === 'kz' ? 'Артықшылықтар' : 'Преимущества'}
            title={language === 'kz' ? 'Сіз не аласыз' : 'Что вы получаете'}
            subtitle={language === 'kz' ? 'Бағдарлама қатысушылары үшін бірегей мүмкіндіктер' : 'Уникальные возможности для участников программы'}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} hoverable className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-secondary-100 flex items-center justify-center text-secondary-600">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {language === 'kz' ? benefit.titleKz : benefit.titleRu}
                </h3>
                <p className="text-slate-600 text-sm">
                  {language === 'kz' ? benefit.descKz : benefit.descRu}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Requirements */}
      <section className="py-16 md:py-24">
        <Container size="md">
          <SectionTitle
            title={language === 'kz' ? 'Кімге қолайлы' : 'Кому это подходит'}
            subtitle={language === 'kz' ? 'Бағдарламаға қатысу үшін негізгі критерийлер' : 'Основные критерии для участия в программе'}
          />

          <Card className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {requirements.map((requirement, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-slate-700">{requirement}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Container>
      </section>

      {/* How to Apply */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-secondary-50/30 to-white">
        <Container>
          <SectionTitle
            badge={language === 'kz' ? 'Өтініш қалай беруге болады' : 'Как подать заявку'}
            title={language === 'kz' ? 'Үш қарапайым қадам' : 'Три простых шага'}
            subtitle={language === 'kz' ? 'Бағдарламаға қатысу процесі' : 'Процесс участия в программе'}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary-500 text-white flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {language === 'kz' ? 'WhatsApp-қа жазыңыз' : 'Напишите в WhatsApp'}
              </h3>
              <p className="text-slate-600 text-sm">
                {language === 'kz' ? '«Модель болғым келеді» деген белгімен хабарлама жіберіңіз' : 'Отправьте сообщение с пометкой "Хочу стать моделью"'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary-500 text-white flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {language === 'kz' ? 'Сұрақтарға жауап беріңіз' : 'Ответьте на вопросы'}
              </h3>
              <p className="text-slate-600 text-sm">
                {language === 'kz' ? 'Бағдарлама сізге қолайлы ма екенін түсіну үшін бірнеше сұрақ қоямыз' : 'Мы зададим несколько вопросов, чтобы понять, подходит ли вам программа'}
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary-500 text-white flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {language === 'kz' ? 'Жауап алыңыз' : 'Получите ответ'}
              </h3>
              <p className="text-slate-600 text-sm">
                {language === 'kz' ? 'Қатысу шарттары туралы толық мәліметпен байланысамыз' : 'Мы свяжемся с вами с подробностями об условиях участия'}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title={language === 'kz' ? 'Модель болуға дайынсыз ба?' : 'Готовы стать моделью?'}
        subtitle={language === 'kz' ? 'Бізге WhatsApp-қа жазыңыз — орындар саны шектеулі' : 'Напишите нам в WhatsApp — количество мест ограничено'}
        variant="gradient"
      />
    </>
  );
}
