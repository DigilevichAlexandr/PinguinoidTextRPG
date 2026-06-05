import type { ClueDefinition } from '../../types/mystery'

export const clues: ClueDefinition[] = [
  {
    id: 'drained-resume',
    name: 'Высосанное резюме',
    description:
      'Ваше резюме. Буквы бледные, как будто из него выкачали уверенность. На полях — следы зубов. Не ваших.',
  },
  {
    id: 'interview-ticket-blood',
    name: 'Талон B-666',
    description:
      'Талон на собеседование. Время: «когда вы опоздаете». В углу пятно — чернила или что-то похуже.',
  },
  {
    id: 'hr-crystal-shard',
    name: 'Осколок HR-кристалла',
    description:
      'Кусочек кристалла со стола Снежинской. Внутри мерцает чужая мотивация. Холодный на ощупь.',
  },
  {
    id: 'empty-motivation-jar',
    name: 'Банка пустой мотивации',
    description:
      'Стеклянная банка с этикеткой «100% Pure Drive». Пустая. На дне — записка: «Спасибо за вклад».',
  },
  {
    id: 'order-badge',
    name: 'Значок Ордена',
    description:
      'Металлический значок: часы, стрелка на 15:04. Девиз: «Опоздать — значит увидеть правду».',
  },
  {
    id: 'vampire-hr-card',
    name: 'Визитка «Алина HR»',
    description:
      'Обратная сторона визитки. Вместо телефона — символ: клыки и галстук. Подпись: «Пью мотивацию. Не беспокоить до понедельника».',
  },
]

export const cluesById = Object.fromEntries(clues.map((c) => [c.id, c]))
