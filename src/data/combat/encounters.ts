import type { CombatEncounter } from '../../types/combat'

export const COMBAT_ENCOUNTERS: CombatEncounter[] = [
  {
    id: 'hr-golem',
    title: 'Голем HR-отказов',
    intro: [
      'Из тумана выходит существо из бумаги и печалей — Голем HR-отказов.',
      'Он не хочет вас убить. Он хочет, чтобы вы сдались и ушли с рынка труда навсегда.',
    ],
    enemyName: 'Голем HR-отказов',
    enemyDescription: 'Собран из отклонённых резюме. Уязвим к харизме и логике.',
    initialTension: 85,
    resistance: 8,
    preferredWin: 'persuade',
    rewards: [
      { stat: 'reputation', value: 5 },
      { stat: 'mood', value: 4 },
    ],
  },
  {
    id: 'garbage-bot',
    title: 'Бунтующий мусорный бот',
    intro: [
      'Мусорный бот Союза заблокировал переулок. «СОРТИРОВКА НЕВОЗМОЖНА» — мигает на корпусе.',
      'Он не враг. Он перегружен смыслом жизни и пластиком.',
    ],
    enemyName: 'Бот «Контейнер-7»',
    enemyDescription: 'Перегретый алгоритм сортировки. Отвлекается бататом и шваброй.',
    initialTension: 70,
    resistance: 5,
    preferredWin: 'distract',
    rewards: [
      { stat: 'reputation', value: 3 },
      { stat: 'money', value: 8 },
    ],
  },
  {
    id: 'energy-thug',
    title: 'Энерговампир-гопник',
    intro: [
      'У перехода стоит Энерговампир в спортивном костюме. «Дай мотивацию, брат» — говорит он.',
      'Убить нельзя — он и так полупрозрачный. Нужен другой выход.',
    ],
    enemyName: 'Вампир «Мотивация»',
    enemyDescription: 'Питается энтузиазмом. Путается от опингвинивания.',
    initialTension: 90,
    resistance: 12,
    preferredWin: 'confuse',
    rewards: [
      { stat: 'mood', value: 6 },
      { stat: 'health', value: 5 },
    ],
  },
  {
    id: 'cartoon-villain-remnant',
    title: 'Остаток мультзлодея',
    intro: [
      'Из рекламного экрана выполз Остаток Мультзлодея — пиксельный, злой, но устаревший.',
      'Он угрожает монологом. Монолог длится слишком долго — это ваш шанс.',
    ],
    enemyName: 'Пиксель-Злодейчик',
    enemyDescription: 'Хочет захватить мир, но застрял в загрузке. Любит спинеры.',
    initialTension: 75,
    resistance: 6,
    preferredWin: 'befriend',
    rewards: [
      { stat: 'mood', value: 8 },
      { stat: 'reputation', value: 4 },
    ],
  },
  {
    id: 'reality-bleach-agent',
    title: 'Агент по отбеливанию реальности',
    intro: [
      'Агент МК предлагает «освежить вашу реальность до корпоративного стандарта».',
      'Белое пятно расползается по асфальту. Сопротивляться можно только странно.',
    ],
    enemyName: 'Агент «Белизна+»',
    enemyDescription: 'Отбеливает факты. Слаб к нестандартной логике и дронам.',
    initialTension: 80,
    resistance: 10,
    preferredWin: 'persuade',
    rewards: [
      { stat: 'reputation', value: 6 },
      { stat: 'money', value: 5 },
    ],
  },
  {
    id: 'mk-ceo',
    title: 'CEO Мировой Корпорации',
    intro: [
      'На сцене космодрома появляется CEO МК в костюме из синергии.',
      '«Вы мешаете бренду» — говорит она. Бой идёт на словах и слайдах.',
    ],
    enemyName: 'CEO «Синергия+»',
    enemyDescription: 'Продаёт иллюзии. Уязвима к фактам и мемам.',
    initialTension: 85,
    resistance: 11,
    preferredWin: 'persuade',
    rewards: [
      { stat: 'reputation', value: 10 },
      { stat: 'money', value: 12 },
    ],
  },
  {
    id: 'employment-complex',
    title: 'Комплекс занятости',
    intro: [
      'Перед вами материализуется Комплекс — архитектура из вакансий и дедлайнов.',
      '«Работа — смысл. Смысл — работа» — повторяет он. Уничтожить нельзя. Можно переубедить.',
    ],
    enemyName: 'Комплекс «Центр+»',
    enemyDescription: 'Коллективный алгоритм труда. Слушает только нестандартные аргументы.',
    initialTension: 95,
    resistance: 14,
    preferredWin: 'confuse',
    rewards: [
      { stat: 'reputation', value: 15 },
      { stat: 'mood', value: 10 },
    ],
  },
]

export const ENCOUNTERS_BY_ID = Object.fromEntries(
  COMBAT_ENCOUNTERS.map((e) => [e.id, e]),
) as Record<string, CombatEncounter>
