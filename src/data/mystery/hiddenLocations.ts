import type { Location } from '../../types/world'

/** Скрытые локации — видны только после разблокировки в расследовании */
export const hiddenLocations: Location[] = [
  {
    id: 'order-hideout',
    name: 'Убежище Ордена',
    description:
      'Подвал кинотеатра «Премьера». Часы на стене показывают 15:04. Здесь опоздание — добродетель, а HR — враг.',
    connections: ['metro'],
    npcIds: [],
    events: [
      {
        id: 'order-meeting',
        title: 'Собрание',
        text: [
          'Агент «Опоздавший» брифует новичков: «Вампиры питаются не кровью. Они питаются “с понедельника начну”».',
          'Сестра Задержка обновляет архив. Ещё 12 человек потеряли мотивацию за неделю.',
        ],
        timeOfDay: ['evening', 'night'],
        effects: [{ stat: 'mood', value: 5 }, { stat: 'reputation', value: 3 }],
        weight: 3,
      },
      {
        id: 'order-archive',
        title: 'Архив',
        text: 'Вы листаете дела. Ваше имя уже есть. Статус: «Опоздал на собеседование с вампиром. Жив».',
        effects: [{ stat: 'reputation', value: 2 }],
        weight: 2,
      },
    ],
  },
  {
    id: 'hr-basement',
    name: 'Подвал Центра занятости',
    description:
      'Лестница вниз. Свет мигает. Запах кофе и поглощённых надежд. Здесь не выдают пособие — здесь его забирают.',
    connections: ['employment-center'],
    npcIds: [],
    events: [
      {
        id: 'basement-whispers',
        title: 'Шёпот',
        text: [
          'Ночью в подвале слышны голоса: «Кандидат #248 — мотивация высока. Рекомендую отказ. Вкуснее будет».',
          'Вы записываете на телефон. Запись — тишина. Телефон высосан? Шутка. Наверное.',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'mood', value: -10 }, { stat: 'health', value: -5 }],
        weight: 4,
      },
      {
        id: 'basement-jar',
        title: 'Банка',
        text: [
          'На полке — банка «Мотивация кандидата». Этикетка с вашим именем. Пустая. Ещё недавно была полной.',
        ],
        timeOfDay: ['evening', 'night'],
        effects: [{ stat: 'mood', value: -8 }],
        weight: 3,
      },
    ],
  },
  {
    id: 'rooftop-antenna',
    name: 'Крыша «Айсберг Плаза»',
    description:
      'Ветер. Антенна. С неё «Синергия-Плюс» транслирует решения о вашей карьере. Сигнал слабый. Как ваша вера.',
    connections: ['abandoned-bc'],
    npcIds: [],
    events: [
      {
        id: 'antenna-signal',
        title: 'Сигнал',
        text: [
          'Антенна ловит волны: «Отклонить. Отклонить. Синергия. Отклонить».',
          'Вы крутите ручку. Одно «принять» — на секунду. Потом снова отказ.',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'reputation', value: 5 }, { stat: 'mood', value: -5 }],
        weight: 3,
      },
    ],
  },
]
