import type { CarrotSabotage } from '../../types/business'

export const MR_CARROT_NAME = 'Мистер Морковка'

export const CARROT_SABOTAGES: CarrotSabotage[] = [
  {
    id: 'price-war',
    name: 'Ценовая война',
    description: 'Морковка сбросил цены на морковку. Клиенты сомневаются в батате.',
    incomePenalty: 0.25,
    extraExpense: 10,
    duration: 3,
  },
  {
    id: 'steal-workers',
    name: 'Переманивание кадров',
    description: 'Морковка предлагает вашим работникам «стабильную корнеплодную карьеру».',
    incomePenalty: 0.15,
    extraExpense: 20,
    duration: 2,
  },
  {
    id: 'bad-reviews',
    name: 'Фейковые отзывы',
    description: 'На бар налетели отзывы: «батат в коктейле — ошибка природы».',
    incomePenalty: 0.3,
    extraExpense: 5,
    duration: 2,
    targetBusiness: 'bar',
  },
  {
    id: 'ai-hack',
    name: 'Взлом Ай-Бататов',
    description: 'Нейросеть начала рекомендовать морковку. Предательство алгоритма.',
    incomePenalty: 0.35,
    extraExpense: 15,
    duration: 3,
    targetBusiness: 'ai-batat',
  },
  {
    id: 'delivery-block',
    name: 'Блокировка маршрутов',
    description: 'Морковные грузовики заняли все дороги Грустнограда.',
    incomePenalty: 0.28,
    extraExpense: 12,
    duration: 2,
    targetBusiness: 'delivery',
  },
  {
    id: 'space-embargo',
    name: 'Космическое эмбарго',
    description: 'Морковка лоббирует запрет батата на орбите. «Только морковь — пища героев».',
    incomePenalty: 0.4,
    extraExpense: 25,
    duration: 3,
    targetBusiness: 'space-export',
  },
  {
    id: 'tax-tip',
    name: 'Донос в налоговую',
    description: 'Анонимный звонок: «У Пингвиноида батат не по стандарту МК».',
    incomePenalty: 0.1,
    extraExpense: 35,
    duration: 1,
  },
  {
    id: 'farm-pests',
    name: 'Морковные вредители',
    description: 'На ферму завезли «сорняки премиум-класса». Рост батата замедлен.',
    incomePenalty: 0.22,
    extraExpense: 8,
    duration: 2,
    targetBusiness: 'farm',
  },
  {
    id: 'rumor-campaign',
    name: 'Кампания «Батат — это миф»',
    description: 'Морковка купил билборды. Город сомневается в вашей миссии.',
    incomePenalty: 0.18,
    extraExpense: 0,
    duration: 3,
  },
  {
    id: 'hostile-takeover',
    name: 'Попытка поглощения',
    description: 'Морковка предлагает купить ваш бизнес за 3 морковки и обещание.',
    incomePenalty: 0.2,
    extraExpense: 30,
    duration: 2,
  },
]

export const CARROT_TAUNTS = [
  '«Батат — уходящая ниша, Пингвиноид. Морковь — будущее».',
  '«Я не разрушаю бизнес. Я оптимизирую рынок в свою пользу».',
  '«Нанял одного вашего работника. Он говорит, морковка слаще».',
  '«Космос не готов к батату. Готов к корнеплоду».',
  '«Ваш бар? Я открою «Морковный кролик». Рядом. С лучшим видом».',
]

export const SABOTAGES_BY_ID = Object.fromEntries(
  CARROT_SABOTAGES.map((s) => [s.id, s]),
) as Record<string, CarrotSabotage>
