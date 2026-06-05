import type { GameCharacter } from '../../types/character'

export const MAIN_CHARACTERS: GameCharacter[] = [
  {
    id: 'pinguinoid',
    name: 'Пингвиноид',
    description:
      'Искусственный гуманоидный пингвин. Последняя надежда сектора Грустнограда и главный герой этой истории. Работает мусорщиком, хотя мир давно забыл, зачем вообще нужны профессии.',
    faction: 'independent',
    defaultAttitude: 'Вы — это вы. Зеркало не врёт, но иногда молчит.',
    abilities: [
      {
        id: 'stubborn-hope',
        name: 'Упрямая надежда',
        description: 'Даже в самый мрачный день настроение падает медленнее.',
        companionBonus: [{ stat: 'mood', value: 2 }],
      },
    ],
    portrait: '/portraits/pinguinoid.svg',
    canCompanion: false,
    companionMinRelation: 100,
    isPlayable: true,
  },
  {
    id: 'young-dima',
    name: 'Молодой мусорщик Дима',
    description:
      'Свежий кадр Союза Мусорщиков. Оптимист без опыта, но с бесконечным запасом энергии. Верит, что мусор — это не конец, а начало чего-то нового.',
    faction: 'garbage-collectors-union',
    defaultAttitude: 'Привет, коллега! Сегодня отличный день для сортировки отходов!',
    abilities: [
      {
        id: 'fresh-energy',
        name: 'Свежая энергия',
        description: 'Поднимает настроение в случайных событиях.',
        eventBonus: { mood: 5 },
        companionBonus: [{ stat: 'mood', value: 3 }],
      },
      {
        id: 'union-contacts',
        name: 'Связи в Союзе',
        description: 'Знает всех на свалке — +5% к собеседованиям мусорщиков.',
        interviewBonus: 5,
      },
    ],
    portrait: '/portraits/young-dima.svg',
    canCompanion: true,
    companionMinRelation: 20,
  },
  {
    id: 'veteran-mark',
    name: 'Бывалый мусорщик Марк',
    description:
      'Ветеран послевоенной эпохи. Помнит времена, когда мусор ещё имел смысл. Молчаливый наставник, чьи советы стоят дороже денег.',
    faction: 'garbage-collectors-union',
    defaultAttitude: 'Молчит, кивает, потом говорит одну фразу — и она меняет всё.',
    abilities: [
      {
        id: 'veteran-wisdom',
        name: 'Мудрость ветерана',
        description: 'Повышает репутацию при путешествиях.',
        companionBonus: [{ stat: 'reputation', value: 2 }],
        eventBonus: { reputation: 4 },
      },
      {
        id: 'street-sense',
        name: 'Уличная смекалка',
        description: 'Знает, где найти лишние деньги в городе.',
        eventBonus: { money: 3 },
      },
    ],
    portrait: '/portraits/veteran-mark.svg',
    canCompanion: true,
    companionMinRelation: 30,
  },
  {
    id: 'scientist-male',
    name: 'Учёный',
    description:
      'Бывший сотрудник Мировой Корпорации. Изучает остатки технологий прошлого и пытается понять, почему мир остановился.',
    faction: 'world-corporation',
    defaultAttitude: 'Интересно... ваш биологический профиль не вписывается в стандартные модели.',
    abilities: [
      {
        id: 'tech-analysis',
        name: 'Технический анализ',
        description: '+10% к собеседованиям на технические вакансии.',
        interviewBonus: 10,
      },
      {
        id: 'lab-samples',
        name: 'Лабораторные пробы',
        description: 'Иногда находит ценные образцы — бонус к деньгам.',
        eventBonus: { money: 5 },
      },
    ],
    portrait: '/portraits/scientist-male.svg',
    canCompanion: true,
    companionMinRelation: 25,
  },
  {
    id: 'scientist-female',
    name: 'Учёная',
    description:
      'Исследовательница из остатков Комплекса. Специализируется на аномалиях и энергетических полях. Знает больше, чем говорит.',
    faction: 'complex',
    defaultAttitude: 'Вы чувствуете это тоже? Поле вокруг вас... необычное.',
    abilities: [
      {
        id: 'anomaly-sense',
        name: 'Чувство аномалий',
        description: 'Помогает в мистическом расследовании — бонус к настроению при событиях.',
        eventBonus: { mood: 3, reputation: 2 },
        companionBonus: [{ stat: 'mood', value: 2 }],
      },
      {
        id: 'complex-archive',
        name: 'Архив Комплекса',
        description: 'Открывает скрытые ветки расследования при высоких отношениях.',
      },
    ],
    portrait: '/portraits/scientist-female.svg',
    canCompanion: true,
    companionMinRelation: 35,
  },
  {
    id: 'lenya-hero',
    name: 'Лёня Герой Будущего',
    description:
      'Рекламный персонаж из старых трансляций. Каким-то образом ожил в Грустнограде и уверен, что геройство — это профессия.',
    faction: 'cartoon',
    defaultAttitude: 'Гражданин! Будущее начинается с твоего следующего поступка!',
    abilities: [
      {
        id: 'hero-speech',
        name: 'Героическая речь',
        description: 'Вдохновляет — сильный бонус к настроению.',
        eventBonus: { mood: 8 },
        companionBonus: [{ stat: 'mood', value: 5 }],
      },
      {
        id: 'future-vision',
        name: 'Видение будущего',
        description: 'Иногда предупреждает о плохих событиях (+репутация).',
        eventBonus: { reputation: 3 },
      },
    ],
    portrait: '/portraits/lenya-hero.svg',
    canCompanion: true,
    companionMinRelation: 15,
  },
  {
    id: 'patsavatsa',
    name: 'Пацаваца',
    description:
      'Загадочное существо неизвестного происхождения. Говорит мало, смотрит много. Некоторые считают его искусственным, другие — проклятием.',
    faction: 'artificial',
    defaultAttitude: '...',
    abilities: [
      {
        id: 'chaos-aura',
        name: 'Аура хаоса',
        description: 'Случайные события становятся непредсказуемее — но иногда выгоднее.',
        eventBonus: { money: 6, mood: -2 },
      },
      {
        id: 'intimidation',
        name: 'Запугивание',
        description: 'Помогает в конфликтных ситуациях.',
        companionBonus: [{ stat: 'reputation', value: 3 }],
      },
    ],
    portrait: '/portraits/patsavatsa.svg',
    canCompanion: true,
    companionMinRelation: 40,
  },
  {
    id: 'sheep-zyuzya',
    name: 'Овечка Зюзя',
    description:
      'Мультяшная овечка из детских передач доавтоматической эпохи. Мирная, наивная и невероятно успокаивающая.',
    faction: 'cartoon',
    defaultAttitude: 'Бе-е-е! Ты хороший друг, правда-правда?',
    abilities: [
      {
        id: 'calm-bleat',
        name: 'Успокаивающее блеяние',
        description: 'Снижает голод и поднимает настроение при путешествиях.',
        companionBonus: [
          { stat: 'mood', value: 4 },
          { stat: 'hunger', value: -3 },
        ],
        eventBonus: { mood: 6 },
      },
      {
        id: 'soft-wool',
        name: 'Мягкая шерсть',
        description: 'Согревает в холодные вечера — бонус к здоровью.',
        companionBonus: [{ stat: 'health', value: 1 }],
      },
    ],
    portrait: '/portraits/sheep-zyuzya.svg',
    canCompanion: true,
    companionMinRelation: 10,
  },
]
