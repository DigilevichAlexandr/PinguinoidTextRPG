import type { NPC } from '../../types/world'

export const npcs: NPC[] = [
  {
    id: 'neighbor-barmaley',
    name: 'Сосед Бармалей',
    role: 'Сосед сверху',
    description: 'Бывший звукорежиссёр. Ходит в тапках и вечно что-то чинит — обычно в 3 ночи.',
    greeting:
      '«Слышь, Пингвиноид, у тебя тоже потолок трещит? Это не трещина — это город дышит. Или задыхается. Один из двух».',
    talkEffects: [{ stat: 'mood', value: 3 }],
    locationId: 'apartment',
    availableAt: ['evening', 'night'],
  },
  {
    id: 'snezhinskaya',
    name: 'Госпожа Снежинская',
    role: 'Специалист Центра занятости',
    description: 'Верит в кристаллы, KPI и то, что «всё наладится к кварталу».',
    greeting:
      '«О, Пингвиноид! Активный поиск — это когда вы приходите, а мы делаем вид, что помогаем. Чем могу?»',
    talkEffects: [{ stat: 'reputation', value: 3 }, { stat: 'mood', value: -2 }],
    locationId: 'employment-center',
    availableAt: ['morning', 'day'],
  },
  {
    id: 'tolya-seller',
    name: 'Толик-продавец',
    role: 'Кассир «Доширачного Рая»',
    description: 'Философ быстрого питания. Знает все вкусы лапши наизусть и одну шутку про зарплату.',
    greeting:
      '«Добро пожаловать в Рай! Рай — это когда доширак по акции. Две за цену одной надежды».',
    talkEffects: [{ stat: 'mood', value: 4 }],
    locationId: 'doshirachny',
    availableAt: ['day', 'evening', 'night'],
  },
  {
    id: 'vityok-unemployed',
    name: 'Витёк Безработный',
    role: 'Постоянный житель парка',
    description: 'В парке с 2019 года. Считает скамейку №7 своей виллой.',
    greeting:
      '«Эй, коллега! Тут вчера HR-менеджер гулял с собакой. Собака смотрела с сочувствием — редкий навык в профессии».',
    talkEffects: [{ stat: 'mood', value: 6 }, { stat: 'reputation', value: 1 }],
    locationId: 'unemployed-park',
    availableAt: ['morning', 'day', 'evening'],
  },
  {
    id: 'guard-petya',
    name: 'Охранник Пётр',
    role: 'Сторож бизнес-центра',
    description: 'Охраняет руины амбиций. Получает 280 зубров и бесплатный кофе из автомата, который не работает.',
    greeting:
      '«Проход закрыт. Ну, формально. На самом деле тут никто не ходит, кроме голубей и стартаперов в отчаянии».',
    talkEffects: [{ stat: 'mood', value: 2 }],
    locationId: 'abandoned-bc',
    availableAt: ['day', 'evening', 'night'],
  },
  {
    id: 'barista-lara',
    name: 'Лара-бариста',
    role: 'Бариста «Последней Зарплаты»',
    description: 'Рисует латте-арт в виде грустного смайлика. Мечтает открыть своё кафе «Первая Зарплата».',
    greeting:
      '«Капучино? Эспрессо? Или наш фирменный — “Аванс”, горький, без сахара?»',
    talkEffects: [{ stat: 'mood', value: 5 }, { stat: 'money', value: -5 }],
    locationId: 'last-salary-cafe',
    availableAt: ['morning', 'day', 'evening'],
  },
  {
    id: 'controller-zinaida',
    name: 'Контролёрша Зинаида',
    role: 'Метро, линия «Север-Юг»',
    description: 'Помнит всех безбилетников по глазам. Безработных узнаёт особенно быстро.',
    greeting:
      '«Проходите. Талончик? Шучу. Но если найдёте работу — купите проездной. Город оценит».',
    talkEffects: [{ stat: 'reputation', value: 2 }],
    locationId: 'metro',
    availableAt: ['morning', 'day', 'evening', 'night'],
  },
  {
    id: 'kirill-it',
    name: 'Кирилл «Сеньор»',
    role: 'Айтишник из элитного района',
    description: 'Работает на удалёнке из ЖК «Код и Котлета». Зарабатывает в 8 раз больше, но «устал от синергии».',
    greeting:
      '«Бро, ты из легаси-жизни? Я тут между митингами. Могу глянуть резюме. Только без крипто-шаманства, ок?»',
    talkEffects: [{ stat: 'reputation', value: 5 }, { stat: 'mood', value: -3 }],
    locationId: 'it-district',
    availableAt: ['day', 'evening'],
  },
]

export const npcsById: Record<string, NPC> = Object.fromEntries(
  npcs.map((npc) => [npc.id, npc]),
)

export function getNpc(id: string): NPC | undefined {
  return npcsById[id]
}
