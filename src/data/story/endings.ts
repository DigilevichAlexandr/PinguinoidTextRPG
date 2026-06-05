import type { StoryEnding } from '../../types/story'

export const ENDING_RESOLVER_SCENE_ID = 'ch10-ending-resolver'

export const STORY_ENDINGS: StoryEnding[] = [
  {
    id: 'batat-king',
    title: 'Король Бататов',
    subtitle: 'Корнеплод правит миром',
    text: [
      'Биржа аплодирует стоя. Вы — Король Бататов, монарх Грустнограда и повелитель грядок.',
      'Морковка в изгнании. МК платит дань. На троне — не золото, а идеально запечённый батат.',
      'КОНЕЦ: Король Бататов.',
    ],
    conditions: {
      allFlags: ['batat-monopoly'],
      stats: { money: { min: 80 } },
      notVisitedScenes: ['ch5-ending-bankrupt'],
    },
    priority: 95,
  },
  {
    id: 'great-garbage-collector',
    title: 'Великий Мусорщик',
    subtitle: 'Хранитель последней профессии',
    text: [
      'Союз провозглашает вас Великим Мусорщиком. Контейнеры — ваши владения, баки — ваша корона.',
      'Марк передаёт швабру. Дима плачет. Город снова пахнет смыслом.',
      'КОНЕЦ: Великий Мусорщик.',
    ],
    conditions: {
      allFlags: ['union-member', 'saved-garbage-men'],
      anyVisitedScenes: ['ch1-ending-union', 'ch9-ending-restore'],
      relationships: [{ characterId: 'veteran-mark', min: 40 }],
    },
    priority: 92,
  },
  {
    id: 'complex-savior',
    title: 'Спаситель Комплекса',
    subtitle: 'Труд без тирании',
    text: [
      'Вы не разрушили Комплекс — вы его исцелили. Работа осталась, но перестала пожирать души.',
      'Учёная улыбается. Мусорщики работают. Батат цветёт. Система дышит.',
      'КОНЕЦ: Спаситель Комплекса.',
    ],
    conditions: {
      allFlags: ['final-work-reform'],
      anyVisitedScenes: ['ch6-ending-forgive', 'ch6-ending-merge'],
    },
    priority: 88,
  },
  {
    id: 'batat-dictator',
    title: 'Диктатор Бататной Империи',
    subtitle: 'Один корнеплод — один закон',
    text: [
      'Империя батата простирается до горизонта. Вы правите железной (окисленной) рукой.',
      'Бар сгорел ради страховки. МК купила молчание. Морковка в подземелье.',
      'КОНЕЦ: Диктатор Бататной Империи.',
    ],
    conditions: {
      allFlags: ['batat-monopoly'],
      anyFlags: ['burned-bar', 'sold-bar-mk'],
      stats: { reputation: { min: 55 } },
    },
    priority: 96,
  },
  {
    id: 'best-friend',
    title: 'Лучший Друг Всех',
    subtitle: 'Никто не остался один',
    text: [
      'Вы попрощались с каждым героем. Каждый — друг. Каждый — семья.',
      'Грустноград не стал утопией, но стал тёплым. Это редкость. Это победа.',
      'КОНЕЦ: Лучший Друг Всех.',
    ],
    conditions: {
      allFlags: ['farewell-all-heroes'],
      minCompanions: 3,
      minHighRelations: { minLevel: 35, count: 4 },
    },
    priority: 90,
  },
  {
    id: 'carrot-victory',
    title: 'Победа Морковки',
    subtitle: 'Оранжевый закат батата',
    text: [
      'Мистер Морковка стоит на холме из моркови. Поля батата — пепел. Вы — в подполье.',
      'Город ест морковь. Город забывает батат. Город живёт.',
      'КОНЕЦ: Победа Морковки.',
    ],
    conditions: {
      anyVisitedScenes: ['ch7-ending-carrot'],
      anyFlags: ['carrot-war-win'],
    },
    priority: 100,
  },
  {
    id: 'robot-world',
    title: 'Мир Роботов',
    subtitle: 'Синергия без человека',
    text: [
      'Мусорщики управляют роботами. Роботы управляют контейнерами. Люди пьют кофе.',
      'Эффективность — 99,7%. Душа — в обновлении. Но мусор вывозится вовремя.',
      'КОНЕЦ: Мир Роботов.',
    ],
    conditions: {
      anyVisitedScenes: ['ch9-ending-robots'],
      anyFlags: ['robot-alliance'],
    },
    priority: 98,
  },
  {
    id: 'mk-victory',
    title: 'Победа Мировой Корпорации',
    subtitle: 'Бренд поглотил город',
    text: [
      'МК победила. Бар — «Синергия». Батат — «продукт партнёра». Вы — актив №7.',
      'Реклама сияет. Город улыбается корпоративной улыбкой. Свобода — в подписке Premium.',
      'КОНЕЦ: Победа Мировой Корпорации.',
    ],
    conditions: {
      anyFlags: ['mk-informant', 'sold-bar-mk'],
      anyVisitedScenes: ['ch1-ending-mk', 'ch4-ending-sold', 'ch8-ending-fake'],
    },
    priority: 97,
  },
  {
    id: 'galaxy-farmer',
    title: 'Фермер Галактики',
    subtitle: 'Батат на орбите',
    text: [
      'Ракета уносит семена батата в космос. Вы — Фермер Галактики.',
      'Марс ждёт. Луна ждёт. Грустноград — лишь первая грядка.',
      'КОНЕЦ: Фермер Галактики.',
    ],
    conditions: {
      allFlags: ['rocket-launched'],
      notVisitedScenes: ['ch5-ending-bankrupt'],
      anyVisitedScenes: ['ch8-ending-launch', 'ch5-ending-monopoly', 'ch5-ending-shared'],
    },
    priority: 89,
  },
  {
    id: 'powerless-pinguinoid',
    title: 'Пингвиноид теряет способности',
    subtitle: 'Герой без силы',
    text: [
      'Разоблачение учёной лишило вас аномальной силы. Опингвинивание не работает.',
      'Вы обычный гуманоидный пингвин в обычном грустном городе. И, странно, это тоже конец.',
      'КОНЕЦ: Пингвиноид теряет способности.',
    ],
    conditions: {
      anyVisitedScenes: ['ch6-ending-expose'],
      anyFlags: ['exposed-scientist', 'betrayed-scientist', 'mk-informant'],
      stats: { mood: { max: 45 } },
    },
    priority: 87,
  },
  {
    id: 'hive-mind',
    title: 'Коллективный разум',
    subtitle: 'Грустноград — один организм',
    text: [
      'Вы слились с Комплексом. Грустноград — единое сознание. Пингвиноид везде.',
      'Батат растёт в облаке. Мусор сортируется мыслью. Вы — мы.',
      'КОНЕЦ: Коллективный разум.',
    ],
    conditions: {
      allFlags: ['final-merge-yes'],
      anyVisitedScenes: ['ch6-ending-merge', 'ch8-ending-complex'],
    },
    priority: 86,
  },
  {
    id: 'bar-legend',
    title: 'Легенда Бара',
    subtitle: 'Культовое место Грустнограда',
    text: [
      'Бар «Пингвиноид» пережил все войны, кризисы и Морковку. Лёня поёт каждую ночь.',
      'Город приходит сюда не пить — приходить вспоминать, зачем живут.',
      'КОНЕЦ: Легенда Бара.',
    ],
    conditions: {
      anyVisitedScenes: ['ch4-ending-legend'],
      anyFlags: ['bar-founder', 'final-freedom-balance'],
      stats: { mood: { min: 50 } },
    },
    priority: 84,
  },
  {
    id: 'last-garbage-collector',
    title: 'Последний Мусорщик',
    subtitle: '30% от былого величия',
    text: [
      'Профессию не отменили полностью — но урезали. Вы последний, кто помнит, как было.',
      'Контейнер №7 ждёт. Как в первый день. Цикл замкнулся — но тише.',
      'КОНЕЦ: Последний Мусорщик.',
    ],
    conditions: {
      anyVisitedScenes: ['ch9-ending-compromise', 'ch1-ending-freelance'],
      anyFlags: ['garbage-compromise', 'freelancer'],
    },
    priority: 83,
  },
  {
    id: 'cartoon-dimension',
    title: 'Мультяшное Измерение',
    subtitle: 'Бе-е-е и героизм навсегда',
    text: [
      'Лёня и Зюзя открывают портал в Мультяшное Измерение. Грустноград становится ярче.',
      'Работа — приключение. Мусор — квест. Батат — легендарный лут.',
      'КОНЕЦ: Мультяшное Измерение.',
    ],
    conditions: {
      relationships: [
        { characterId: 'lenya-hero', min: 40 },
        { characterId: 'sheep-zyuzya', min: 35 },
      ],
      anyVisitedScenes: ['ch4-ending-legend'],
      anyFlags: ['zyuzya-friend', 'bar-concert'],
    },
    priority: 85,
  },
  {
    id: 'lab-destroyer',
    title: 'Разрушитель Лабораторий',
    subtitle: 'Наука под судом',
    text: [
      'Лаборатория «Гомо+» в руинах. Комплекс ослаблен. Этика победила силу.',
      'Вы стоите на обломках и чувствуете: иногда разрушение — это тоже забота.',
      'КОНЕЦ: Разрушитель Лабораторий.',
    ],
    conditions: {
      allFlags: ['lab-destroyer', 'final-freedom-destroy'],
      anyVisitedScenes: ['ch3-ending-destroy'],
    },
    priority: 82,
  },
  {
    id: 'batat-bankrupt',
    title: 'Банкрот-Мечтатель',
    subtitle: 'Империя на пельменях',
    text: [
      'Бизнес рухнул. Гусиноид одолжил пельмени. Лёня верит, что это временно.',
      'Вы бедны, но свободны. Батат в сердце — богаче любой монополии.',
      'КОНЕЦ: Банкрот-Мечтатель.',
    ],
    conditions: {
      anyVisitedScenes: ['ch5-ending-bankrupt'],
      anyFlags: ['batat-bankrupt'],
    },
    priority: 81,
  },
  {
    id: 'work-utopia',
    title: 'Утопия Труда',
    subtitle: 'Все заняты навсегда',
    text: [
      'Грустноград работает без остановки. Все заняты. Все устали. Все сыты.',
      'Пингвиноид у бака — памятник. Цикл замкнулся.',
      'КОНЕЦ: Утопия Труда.',
    ],
    conditions: {
      allFlags: ['final-work-accept'],
    },
    priority: 50,
  },
  {
    id: 'balanced-future',
    title: 'Сбалансированное Будущее',
    subtitle: 'Батат, морковь и люди',
    text: [
      'Комплекс реформирован. Рынки поделены. Мусорщики на месте. Бар открыт.',
      'Не идеально — но по-человечески. Грустноград выжил.',
      'КОНЕЦ: Сбалансированное Будущее.',
    ],
    conditions: {
      anyFlags: ['final-work-reform', 'final-freedom-balance', 'crop-treaty'],
      anyVisitedScenes: ['ch7-ending-treaty', 'ch5-ending-shared'],
    },
    priority: 45,
  },
  {
    id: 'freedom-chaos',
    title: 'Хаос Свободы',
    subtitle: 'Комплекс разрушен',
    text: [
      'Комплекс пал. Город хаотичен, живой, пугающий. МК банкрот.',
      'Свобода дорога. Но батат всё ещё растёт — и это главное.',
      'КОНЕЦ: Хаос Свободы.',
    ],
    conditions: {
      allFlags: ['final-freedom-destroy'],
    },
    priority: 48,
  },
]

export const ENDINGS_BY_ID = Object.fromEntries(
  STORY_ENDINGS.map((e) => [e.id, e]),
) as Record<string, StoryEnding>
