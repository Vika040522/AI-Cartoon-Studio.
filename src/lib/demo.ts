export const DEMO_POSTERS = [
  'https://images.pexels.com/photos/31120860/pexels-photo-31120860.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/25626589/pexels-photo-25626589.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/35397607/pexels-photo-35397607.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/31769325/pexels-photo-31769325.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/39714307/pexels-photo-39714307.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/8832742/pexels-photo-8832742.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

export const STYLES = [
  { id: '3d', label: '3D анимация' },
  { id: 'anime', label: 'Аниме' },
  { id: '2d', label: 'Классическая 2D' },
  { id: 'stopmotion', label: 'Пластилиновая' },
  { id: 'watercolor', label: 'Акварель' },
  { id: 'comic', label: 'Комикс' },
  { id: 'cinematic', label: 'Кинореализм (4K)' },
  { id: 'live-action', label: 'Реалистичный сериал' },
  { id: 'photorealistic', label: 'Фотореализм' },
  { id: 'scifi-film', label: 'Sci-Fi / Фантастика' },
];

export const VOICES = [
  { id: 'alina', name: 'Алина', accent: 'Молодой женский, тёплый', lang: 'Русский', emoji: '👩' },
  { id: 'mikhail', name: 'Михаил', accent: 'Мужской, глубокий', lang: 'Русский', emoji: '🧔' },
  { id: 'sonya', name: 'Соня', accent: 'Детский, весёлый', lang: 'Русский', emoji: '👧' },
  { id: 'dmitry', name: 'Дмитрий', accent: 'Мужской, героический', lang: 'Русский', emoji: '🦸' },
  { id: 'vera', name: 'Вера', accent: 'Женский, мудрый', lang: 'Русский', emoji: '🧙' },
  { id: 'lestrange', name: 'Lestrange', accent: 'Драматичный злодей', lang: 'English', emoji: '🧛' },
  { id: 'kira', name: 'Кира', accent: 'Аниме-девушка', lang: 'Русский', emoji: '🌸' },
  { id: 'robot', name: 'БОБ-7', accent: 'Робот, синтезатор', lang: 'Без языка', emoji: '🤖' },
];

export const PLANS = [
  {
    id: 'free',
    name: 'Старт',
    price: 0,
    period: 'навсегда',
    credits: '60 кредитов в месяц',
    features: [
      '3 мультфильма в месяц',
      'Видео до 30 секунд',
      'Базовые голоса озвучки',
      'Водяной знак на видео',
      'Библиотека персонажей до 10',
    ],
    cta: 'Начать бесплатно',
    highlight: false,
  },
  {
    id: 'creator',
    name: 'Креатор',
    price: 9.99,
    period: 'в месяц',
    credits: '1500 кредитов в месяц',
    features: [
      'Неограниченно мультфильмов',
      'Видео до 3 минут',
      'Все голоса + клонирование голоса',
      'Без водяных знаков',
      'Сериалы с полным сезоном',
      'Приоритетная генерация',
    ],
    cta: 'Оформить Креатор',
    highlight: true,
  },
  {
    id: 'studio',
    name: 'Студия',
    price: 29.99,
    period: 'в месяц',
    credits: '6000 кредитов в месяц',
    features: [
      'Всё из тарифа Креатор',
      'Видео до 10 минут, 4K',
      'Командный доступ до 5 человек',
      'Экспорт исходников и сценариев',
      'Персональный менеджер',
      'API для интеграций',
    ],
    cta: 'Оформить Студию',
    highlight: false,
  },
];

export const STYLE_LABEL: Record<string, string> = Object.fromEntries(
  STYLES.map((s) => [s.id, s.label])
);
export const GENRE_LABEL: Record<string, string> = {};
