import { Hero } from '../components/sections/Hero';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { SummarySection } from '../components/sections/SummarySection';
import { CTASection } from '../components/sections/CTASection';
import { Container } from '../components/layout/Container';
import { Card } from '../components/ui/Card';
import { SectionTitle } from '../components/ui/SectionTitle';
import { useLanguage } from '../context/LanguageContext';

export function HowItWorks() {
  const { language, t } = useLanguage();

  return (
    <>
      <Hero
        title={t('how.badge')}
        subtitle={language === 'kz' ? 'Әрекет принципі және нәтижеге жол' : 'Как работает OTEKOFF и за счёт чего вы видите результат'}
        description={language === 'kz' ? 'Тері арқылы әсер — бұл дененің ең үлкен шығару мүшесі' : 'Воздействие идёт через кожу — это самый большой выделительный орган тела'}
        showButtons={false}
        badge={language === 'kz' ? 'Механизм' : 'Механизм'}
      />

      <HowItWorksSection showTitle={false} />

      <SummarySection />

      {/* Consultation Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                badge={language === 'kz' ? '1-қадам' : 'Шаг 1'}
                title={language === 'kz' ? 'Кеңес алу' : 'Консультация'}
                subtitle={language === 'kz' ? 'Өнім туралы бәрін айтып, сұрақтарға жауап береміз' : 'Расскажем всё о продукте и ответим на вопросы'}
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                {language === 'kz' ? (
                  <>
                    <p>Барлығы WhatsApp-қа қарапайым хабарламадан басталады. Бізге жазыңыз, біз өнім, оның қасиеттері және қолдану тәсілдері туралы толық айтып береміз.</p>
                    <p>Кеңес толығымен тегін. Біз асықтырмаймыз және қыспаймыз — сұрақтарыңызға жауап беріп, түсінуге көмектесеміз.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Барлық сұрақтарға жауап береміз
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Құрамы туралы айтамыз
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Қысымсыз және мәжбүрлемей
                      </li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p>Всё начинается с простого сообщения в WhatsApp. Напишите нам, и мы подробно расскажем о продукте, его свойствах и способах применения.</p>
                    <p>Консультация полностью бесплатная. Мы не торопим и не давим — просто отвечаем на ваши вопросы и помогаем разобраться.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Отвечаем на все вопросы
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Рассказываем о составе
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Без давления и навязывания
                      </li>
                    </ul>
                  </>
                )}
              </div>
            </div>
            <Card className="bg-gradient-to-br from-secondary-50 to-white border border-secondary-100">
              <div className="text-center py-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-[var(--shadow-soft)] flex items-center justify-center text-secondary-500">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-2">{language === 'kz' ? 'WhatsApp кеңес' : 'WhatsApp консультация'}</h4>
                <p className="text-slate-600">{language === 'kz' ? '15-30 минут ішінде жылдам жауаптар' : 'Быстрые ответы в течение 15-30 минут'}</p>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Selection Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-secondary-50/30">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Card className="bg-gradient-to-br from-secondary-50 to-white border border-secondary-100 order-2 lg:order-1">
              <div className="text-center py-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-[var(--shadow-soft)] flex items-center justify-center text-secondary-500">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-2">{language === 'kz' ? 'Жеке таңдау' : 'Индивидуальный подбор'}</h4>
                <p className="text-slate-600">{language === 'kz' ? 'Дәл сізге оңтайлы нұсқаны ұсынамыз' : 'Рекомендуем оптимальный вариант именно для вас'}</p>
              </div>
            </Card>
            <div className="order-1 lg:order-2">
              <SectionTitle
                badge={language === 'kz' ? '2-қадам' : 'Шаг 2'}
                title={language === 'kz' ? 'Нұсқаны таңдау' : 'Подбор варианта'}
                subtitle={language === 'kz' ? 'Мақсаттарыңызға сай оңтайлы пакетті ұсынамыз' : 'Рекомендуем оптимальный пакет под ваши цели'}
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                {language === 'kz' ? (
                  <>
                    <p>Сіздің қажеттіліктеріңіз бен мақсаттарыңыз негізінде қолайлы пакетті ұсынамыз. Тәжірибеңізді, күтулеріңізді және бюджетіңізді ескереміз.</p>
                    <p>Сіз әрқашан басқа нұсқаны таңдай аласыз — біз тек ұсыныс береміз, шешім сіздікі.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Мақсаттарыңызды ескереміз
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Оңтайлы пакетті таңдаймыз
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Таңдау әрқашан сіздікі
                      </li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p>На основе ваших потребностей и целей мы рекомендуем подходящий пакет. Учитываем ваш опыт, ожидания и бюджет.</p>
                    <p>Вы всегда можете выбрать другой вариант — мы просто даём рекомендацию, решение за вами.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Учитываем ваши цели
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Подбираем оптимальный пакет
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Выбор всегда за вами
                      </li>
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Delivery Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle
                badge={language === 'kz' ? '3-қадам' : 'Шаг 3'}
                title={language === 'kz' ? 'Рәсімдеу және жеткізу' : 'Оформление и доставка'}
                subtitle={language === 'kz' ? 'Тапсырысты тез және ыңғайлы аласыз' : 'Быстро и удобно получаете заказ'}
                centered={false}
              />
              <div className="space-y-4 text-slate-600">
                {language === 'kz' ? (
                  <>
                    <p>Пакетті таңдағаннан кейін тапсырысты рәсімдейміз. Төлем тәсілі мен ыңғайлы жеткізу нұсқасын келісеміз.</p>
                    <p>Бүкіл Қазақстан бойынша жеткіземіз. Астанада курьерлік жеткізу қолжетімді. Барлық шарттарды WhatsApp-та талқылаймыз.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Бүкіл Қазақстан бойынша жеткізу
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Астанада курьер
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Ыңғайлы төлем тәсілдері
                      </li>
                    </ul>
                  </>
                ) : (
                  <>
                    <p>После выбора пакета оформляем заказ. Согласовываем способ оплаты и удобный вариант доставки.</p>
                    <p>Доставляем по всему Казахстану. В Астане доступна курьерская доставка. Все условия обсуждаем в WhatsApp.</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Доставка по всему Казахстану
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Курьер в Астане
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Удобные способы оплаты
                      </li>
                    </ul>
                  </>
                )}
              </div>
            </div>
            <Card className="bg-gradient-to-br from-secondary-50 to-white border border-secondary-100">
              <div className="text-center py-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white shadow-[var(--shadow-soft)] flex items-center justify-center text-secondary-500">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-2">{language === 'kz' ? 'Жылдам жеткізу' : 'Быстрая доставка'}</h4>
                <p className="text-slate-600">{language === 'kz' ? 'Бүкіл Қазақстан бойынша жеткіземіз' : 'Доставляем по всему Казахстану'}</p>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <CTASection
        title={language === 'kz' ? 'Бастауға дайынсыз ба?' : 'Готовы начать?'}
        subtitle={language === 'kz' ? 'Бізге WhatsApp-қа жазыңыз — нәтижеге бірінші қадам' : 'Напишите нам в WhatsApp — первый шаг к результату'}
        variant="gradient"
      />
    </>
  );
}
