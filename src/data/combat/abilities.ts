import type { CombatAbility } from '../../types/combat'

export const COMBAT_ABILITIES: CombatAbility[] = [
  {
    id: 'opingvinivanie',
    name: 'Опингвинивание',
    description: 'Превращает противника в союзника... морально. Он начинает думать, что тоже пингвин.',
    owner: 'pinguinoid',
    primaryStat: 'charisma',
    baseChance: 55,
    tensionReduction: 28,
    willCost: 8,
    winType: 'confuse',
    successMessages: [
      'Противник машет крыльями, которых у него нет. Напряжение тает.',
      '«Я... тоже пингвиноид?» — спрашивает враг и садится на воображаемый лёд.',
    ],
    failMessages: [
      'Пингвинизация отскакивает. Противник лишь чешет затылок.',
    ],
  },
  {
    id: 'obatachivanie',
    name: 'Обатачивание',
    description: 'Бросок батата. Не урон — отвлечение, уважение к корнеплоду и пауза в конфликте.',
    owner: 'pinguinoid',
    primaryStat: 'agility',
    baseChance: 60,
    tensionReduction: 22,
    willCost: 5,
    winType: 'distract',
    successMessages: [
      'Батат приземляется точно в руки врага. Он инстинктивно его чистит. Бой забыт.',
      'Корнеплодная дипломатия сработала. Противник смотрит на батат, не на вас.',
    ],
    failMessages: [
      'Батат пролетел мимо и укатился в контейнер. Враг не оценил.',
    ],
  },
  {
    id: 'transform-beast',
    name: 'Превращение в зверя',
    description: 'Пингвиноид выпускает внутреннего зверя. Сила растёт, враг пугается неожиданностью.',
    owner: 'pinguinoid',
    primaryStat: 'strength',
    baseChance: 50,
    tensionReduction: 20,
    willCost: 10,
    winType: 'pacify',
    successMessages: [
      'Рёв... скорее, громкое «кря». Противник отступает, смущённый.',
      'Звериная форма не убивает — она завораживает. Враг сдаётся из эстетического шока.',
    ],
    failMessages: [
      'Зверь вышел, но сразу захотел батат. Момент упущен.',
    ],
  },
  {
    id: 'transform-human',
    name: 'Превращение в человека',
    description: 'Внезапная человечность. Враг видит «своего» и теряет агрессию.',
    owner: 'pinguinoid',
    primaryStat: 'charisma',
    baseChance: 52,
    tensionReduction: 24,
    willCost: 7,
    winType: 'befriend',
    successMessages: [
      '«О, вы тоже из HR? Шучу. Пойдём пить чай» — предлагает противник.',
      'Человеческий облик снимает напряжение. Конфликт превращается в разговор.',
    ],
    failMessages: [
      'Превращение вышло кривым. Враг видит подозрительного кандидата в костюме.',
    ],
  },
  {
    id: 'fidget-spinner',
    name: 'Фиджет Спинер Правосудия',
    description: 'Лёня раскручивает спинер. Враг заворожён справедливостью и крутящимся пластиком.',
    owner: 'lenya-hero',
    primaryStat: 'charisma',
    baseChance: 58,
    tensionReduction: 30,
    willCost: 6,
    winType: 'distract',
    successMessages: [
      'Спинер гудит как мотор мечты. Противник подпевает гимн будущего.',
      'Правосудие крутится. Враг сдаётся, не понимая почему, но с чувством долга.',
    ],
    failMessages: [
      'Спинер заклинило. Лёня грустит. Враг не впечатлён.',
    ],
  },
  {
    id: 'drone-call',
    name: 'Вызов дрона',
    description: 'Лёня вызывает дрон. Тот снимает конфликт на камеру — врагу неловко.',
    owner: 'lenya-hero',
    primaryStat: 'intelligence',
    baseChance: 54,
    tensionReduction: 25,
    willCost: 8,
    winType: 'persuade',
    successMessages: [
      'Дрон транслирует: «Гражданин, смиритесь красиво». Враг смиряется.',
      'Запись уходит в архив героизма. Противник не хочет попасть в плохой монтаж.',
    ],
    failMessages: [
      'Дрон улетел за пельменями. Поддержки нет.',
    ],
  },
  {
    id: 'mop-strike',
    name: 'Удар шваброй',
    description: 'Марк не бьёт — он моет пол под ногами врага. Скользко. Стыдно. Эффективно.',
    owner: 'veteran-mark',
    primaryStat: 'strength',
    baseChance: 62,
    tensionReduction: 26,
    willCost: 5,
    winType: 'pacify',
    successMessages: [
      'Пол блестит. Враг скользит, но не падает — слишком уважает Марка.',
      'Швабра — продолжение руки ветерана. Противник сдаётся, чтобы не мешать уборке.',
    ],
    failMessages: [
      'Швабра застряла в луже кетчупа. Марк вздыхает с достоинством.',
    ],
  },
  {
    id: 'dima-dash',
    name: 'Рывок мусорщика',
    description: 'Дима мчится, хватает мусорный пакет врага и убегает. Без пакета агрессия падает.',
    owner: 'young-dima',
    primaryStat: 'agility',
    baseChance: 65,
    tensionReduction: 24,
    willCost: 4,
    winType: 'distract',
    successMessages: [
      'Дима уносит пакет с «планами мести». Без планов враг теряет смысл боя.',
      'Рывок мусорщика! Противник остался без реквизита. Сцена рушится.',
    ],
    failMessages: [
      'Дима споткнулся о контейнер. Пакет остался при враге.',
    ],
  },
]

export const ABILITIES_BY_ID = Object.fromEntries(
  COMBAT_ABILITIES.map((a) => [a.id, a]),
) as Record<string, CombatAbility>
