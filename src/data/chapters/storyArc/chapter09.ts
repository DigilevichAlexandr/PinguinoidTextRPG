import type { Chapter } from '../../../types/game'

const ID = 'chapter-9'

export const chapter09: Chapter = {
  id: ID,
  number: 9,
  title: 'Отмена мусорщиков',
  startSceneId: 'ch9-cancel-start',
  scenes: [
    {
      id: 'ch9-cancel-start',
      chapterId: ID,
      title: 'Указ №404',
      text: [
        'МК и Комплекс издают указ: мусорщики «устарели». Роботы заберут контейнеры. Без компенсации.',
        'Старый мусорщик плачет у бака: «Я здесь тридцать лет. Меня отменили».',
        'Пингвиноид чувствует — это личное.',
      ],
      choices: [
        {
          id: 'ch9-strike',
          text: 'Организовать забастовку',
          nextSceneId: 'ch9-strike',
        },
        {
          id: 'ch9-negotiate',
          text: 'Переговоры с МК',
          nextSceneId: 'ch9-negotiate',
        },
        {
          id: 'ch9-side-archive',
          text: 'Побочное: Архив мусорной истории',
          nextSceneId: 'ch9-side-archive',
        },
      ],
    },
    {
      id: 'ch9-side-archive',
      chapterId: ID,
      title: 'Побочное: Архив',
      text: 'Вы собираете истории мусорщиков. Книга «Грустноград за контейнером». Бестселлер.',
      choices: [
        {
          id: 'ch9-arch-strike',
          text: 'К забастовке',
          nextSceneId: 'ch9-strike',
          effects: [{ stat: 'reputation', value: 10 }],
        },
      ],
    },
    {
      id: 'ch9-strike',
      chapterId: ID,
      title: 'Забастовка',
      text: 'Контейнеры не вывозятся. Город воняет. МК нервничает. Роботы ломаются о бататы.',
      choices: [
        {
          id: 'ch9-strike-win',
          text: 'Добиться отмены указа',
          nextSceneId: 'ch9-ending-restore',
        },
        {
          id: 'ch9-strike-robots',
          text: 'Примириться с роботами',
          nextSceneId: 'ch9-ending-robots',
        },
      ],
    },
    {
      id: 'ch9-negotiate',
      chapterId: ID,
      title: 'Переговоры',
      text: 'МК предлагает: мусорщики станут «консультантами по утилизации». Зарплата — 30% от прежней.',
      choices: [
        {
          id: 'ch9-accept',
          text: 'Принять компромисс',
          nextSceneId: 'ch9-ending-compromise',
        },
        {
          id: 'ch9-reject',
          text: 'Отказать — к забастовке',
          nextSceneId: 'ch9-strike',
        },
      ],
    },
    {
      id: 'ch9-ending-restore',
      chapterId: ID,
      title: 'Концовка: Восстановление',
      text: 'Указ отменён. Мусорщики снова у баков. Город дышит. Глава 9 завершена.',
      choices: [
        {
          id: 'ch9-to-ch10',
          text: 'Глава 10: Выбор',
          nextSceneId: 'ch10-future-start',
          changeRelationship: { characterId: 'veteran-mark', delta: 25 },
        },
      ],
    },
    {
      id: 'ch9-ending-robots',
      chapterId: ID,
      title: 'Концовка: Союз с роботами',
      text: 'Мусорщики управляют роботами. Синергия. Глава 9 завершена.',
      choices: [{ id: 'ch9-rob-ch10', text: 'Глава 10', nextSceneId: 'ch10-future-start' }],
    },
    {
      id: 'ch9-ending-compromise',
      chapterId: ID,
      title: 'Концовка: Компромисс',
      text: '30% зарплаты. Лучше, чем ничего. Глава 9 завершена.',
      choices: [
        {
          id: 'ch9-com-ch10',
          text: 'Глава 10',
          nextSceneId: 'ch10-future-start',
          effects: [{ stat: 'mood', value: -5 }],
        },
      ],
    },
  ],
}
