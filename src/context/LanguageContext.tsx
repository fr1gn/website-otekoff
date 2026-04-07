import { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'ru' | 'kz';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.about': 'О продукте',
    'nav.how': 'Как это работает',
    'nav.benefits': 'Чем полезно',
    'nav.instruction': 'Инструкция',
    'nav.reviews': 'Отзывы',
    'nav.model': 'Стать моделью',
    'nav.pricing': 'Цены',
    'nav.faq': 'FAQ',
    'nav.contact': 'Контакты',

    // Hero
    'hero.title': 'Домашний уход против отёков',
    'hero.subtitle': 'Лёгкость тела — уже после первой процедуры',
    'hero.description': 'Минеральный комплекс для ванны и душа. Помогает справиться с отёчностью, вернуть лёгкость и расслабиться — прямо у вас дома.',

    // Buttons
    'btn.whatsapp': 'Написать в WhatsApp',
    'btn.consult': 'Получить консультацию',
    'btn.instagram': 'Instagram',
    'btn.apply': 'Подать заявку',
    'btn.learnMore': 'Узнать больше',

    // Features
    'features.badge': 'Почему OtekOFF',
    'features.title': 'Что делает продукт особенным',
    'features.subtitle': 'Натуральный состав, который работает через тепло, воду и минеральную среду',

    // Benefits
    'benefits.badge': 'Чем полезно',
    'benefits.title': 'Что вы почувствуете',
    'benefits.subtitle': 'Что отмечают наши клиенты после процедур',

    // Instruction
    'instruction.badge': 'Инструкция',
    'instruction.title': 'Как применять OtekOFF',
    'instruction.subtitle': 'Два способа использования — выберите подходящий',
    'instruction.bath': 'Ванна',
    'instruction.shower': 'Душ',

    // Reviews
    'reviews.badge': 'Отзывы',
    'reviews.title': 'Что говорят клиенты',
    'reviews.subtitle': 'Реальные истории наших покупателей',

    // Pricing
    'pricing.badge': 'Пакеты и цены',
    'pricing.title': 'Выберите подходящий вариант',
    'pricing.subtitle': 'Чем больше пакет — тем выгоднее цена за единицу',
    'pricing.pack': 'пачка',
    'pricing.packs2': 'пачки',
    'pricing.packs5': 'пачек',
    'pricing.popular': 'Популярный',

    // HowItWorks
    'how.badge': 'Как это работает',
    'how.title': 'Как работает OtekOFF',
    'how.subtitle': 'Тепло, минеральный состав и поддержка естественных процессов организма',

    // FAQ
    'faq.badge': 'FAQ',
    'faq.title': 'Часто задаваемые вопросы',
    'faq.subtitle': 'Ответы на популярные вопросы о нашем продукте',

    // CTA
    'cta.title': 'Хотите попробовать OtekOFF?',
    'cta.subtitle': 'Напишите в WhatsApp — подберём подходящий вариант и ответим на вопросы',

    // Trust
    'trust.title': 'Почему нам доверяют',
    'trust.subtitle': 'Качество и безопасность — наши приоритеты',

    // BecomeModel
    'model.badge': 'Особое предложение',
    'model.title': 'Хотите стать моделью?',
    'model.description': 'Протестируйте продукт и получите подробности в WhatsApp. Количество мест ограничено.',

    // Mid CTA
    'midcta.title': 'Есть вопросы по продукту?',
    'midcta.subtitle': 'Бесплатная консультация в WhatsApp — отвечаем в течение 15 минут',
  },
  kz: {
    // Navigation
    'nav.home': 'Басты бет',
    'nav.about': 'Өнім туралы',
    'nav.how': 'Қалай жұмыс істейді',
    'nav.benefits': 'Неге пайдалы',
    'nav.instruction': 'Нұсқаулық',
    'nav.reviews': 'Пікірлер',
    'nav.model': 'Модель болу',
    'nav.pricing': 'Бағалар',
    'nav.faq': 'FAQ',
    'nav.contact': 'Байланыс',

    // Hero
    'hero.title': 'Ісікке қарсы үйде күтім',
    'hero.subtitle': 'Дене жеңілдігі — алғашқы рәсімнен кейін',
    'hero.description': 'Ванна мен душқа арналған минералды кешен. Ісікпен күресуге, жеңілдікті қайтаруға және демалуға көмектеседі — үйіңізде.',

    // Buttons
    'btn.whatsapp': 'WhatsApp-қа жазу',
    'btn.consult': 'Кеңес алу',
    'btn.instagram': 'Instagram',
    'btn.apply': 'Өтінім беру',
    'btn.learnMore': 'Толығырақ білу',

    // Features
    'features.badge': 'Неге OtekOFF',
    'features.title': 'Өнімді ерекше ететін не',
    'features.subtitle': 'Жылылық, су және минералды орта арқылы жұмыс істейтін табиғи құрам',

    // Benefits
    'benefits.badge': 'Неге пайдалы',
    'benefits.title': 'Не сезінесіз',
    'benefits.subtitle': 'Рәсімдерден кейін клиенттеріміз байқайтын нәтижелер',

    // Instruction
    'instruction.badge': 'Нұсқаулық',
    'instruction.title': 'OtekOFF қалай қолдану',
    'instruction.subtitle': 'Екі қолдану тәсілі — өзіңізге ыңғайлысын таңдаңыз',
    'instruction.bath': 'Ванна',
    'instruction.shower': 'Душ',

    // Reviews
    'reviews.badge': 'Пікірлер',
    'reviews.title': 'Клиенттер не айтады',
    'reviews.subtitle': 'Біздің сатып алушылардың нақты тарихтары',

    // Pricing
    'pricing.badge': 'Пакеттер мен бағалар',
    'pricing.title': 'Сізге сай нұсқаны таңдаңыз',
    'pricing.subtitle': 'Пакет көп болған сайын — бірлік бағасы тиімдірек',
    'pricing.pack': 'бума',
    'pricing.packs2': 'бума',
    'pricing.packs5': 'бума',
    'pricing.popular': 'Танымал',

    // HowItWorks
    'how.badge': 'Қалай жұмыс істейді',
    'how.title': 'OtekOFF қалай жұмыс істейді',
    'how.subtitle': 'Жылылық, минералды құрам және ағзаның табиғи процестерін қолдау',

    // FAQ
    'faq.badge': 'FAQ',
    'faq.title': 'Жиі қойылатын сұрақтар',
    'faq.subtitle': 'Біздің өнім туралы танымал сұрақтарға жауаптар',

    // CTA
    'cta.title': 'OtekOFF сынап көргіңіз келе ме?',
    'cta.subtitle': 'WhatsApp-қа жазыңыз — сізге сай нұсқаны таңдап, сұрақтарыңызға жауап береміз',

    // Trust
    'trust.title': 'Неге бізге сенеді',
    'trust.subtitle': 'Сапа мен қауіпсіздік — біздің басымдықтарымыз',

    // BecomeModel
    'model.badge': 'Ерекше ұсыныс',
    'model.title': 'Модель болғыңыз келе ме?',
    'model.description': 'Өнімді сынап көріңіз және WhatsApp-та толық ақпарат алыңыз. Орындар саны шектеулі.',

    // Mid CTA
    'midcta.title': 'Өнім туралы сұрақтарыңыз бар ма?',
    'midcta.subtitle': 'WhatsApp-та тегін кеңес — 15 минут ішінде жауап береміз',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    return translations[language][key] || translations.ru[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
