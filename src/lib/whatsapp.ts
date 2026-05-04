const WA_NUMBER = '77082686979';

const messages = {
  ru: 'Здравствуйте! Хотел(а) бы узнать подробнее. Пишу с веб-сайта otekoff.net',
  kz: 'Сәлеметсіз бе! Толығырақ білгім келеді. otekoff.net веб-сайтынан жазып отырмын',
} as const;

export function getWhatsAppUrl(language: 'ru' | 'kz' = 'ru'): string {
  const text = encodeURIComponent(messages[language]);
  return `https://wa.me/${WA_NUMBER}?text=${text}`;
}
