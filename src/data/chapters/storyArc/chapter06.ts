import type { Chapter } from '../../../types/game'

const ID = 'chapter-6'

export const chapter06: Chapter = {
  id: ID,
  number: 6,
  title: 'Возвращение учёного',
  startSceneId: 'ch6-return-start',
  scenes: [
    {
      id: 'ch6-return-start',
      chapterId: ID,
      title: 'Метро ночью',
      text: [
        'Учёная появляется на платформе. Изменилась — глаза светятся, как кристалл в Центре занятости.',
        '«Я вернулась. Не та, что ушла. Комплекс сделал своё. Но я помню вас».',
        'Учёный ждёт в тени. Пацаваца снова молчит. Это тревожно.',
      ],
      choices: [
        {
          id: 'ch6-trust',
          text: 'Довериться учёной',
          nextSceneId: 'ch6-truth',
          changeRelationship: { characterId: 'scientist-female', delta: 20 },
        },
        {
          id: 'ch6-investigate',
          text: 'Расследовать — побочное',
          nextSceneId: 'ch6-side-blood',
        },
        {
          id: 'ch6-expose',
          text: 'Разоблачить публично',
          nextSceneId: 'ch6-ending-expose',
        },
      ],
    },
    {
      id: 'ch6-side-blood',
      chapterId: ID,
      title: 'Побочное: Анализ',
      text: 'Учёный берёт пробы. «Это не клон. Это слияние с Комплексом. Обратимо. Может быть».',
      choices: [
        {
          id: 'ch6-blood-truth',
          text: 'Выслушать правду',
          nextSceneId: 'ch6-truth',
          grantClues: ['scientist-merge'],
        },
      ],
    },
    {
      id: 'ch6-truth',
      chapterId: ID,
      title: 'Правда',
      text: 'Учёная рассказывает: гомозвери — попытка Комплекса вернуть «человечность в труд». Провал. Урок.',
      choices: [
        {
          id: 'ch6-forgive',
          text: 'Простить и объединиться',
          nextSceneId: 'ch6-ending-forgive',
        },
        {
          id: 'ch6-merge',
          text: 'Слиться с Комплексом вместе с ней',
          nextSceneId: 'ch6-ending-merge',
        },
      ],
    },
    {
      id: 'ch6-ending-forgive',
      chapterId: ID,
      title: 'Концовка: Примирение',
      text: 'Вы работаете вместе. Наука и батат. Глава 6 завершена.',
      choices: [{ id: 'ch6-to-ch7', text: 'Глава 7: Война', nextSceneId: 'ch7-war-start' }],
    },
    {
      id: 'ch6-ending-expose',
      chapterId: ID,
      title: 'Концовка: Разоблачение',
      text: 'Пресс-конференция. Учёная в отставке. Комплекс злится. Глава 6 завершена.',
      choices: [
        {
          id: 'ch6-exp-ch7',
          text: 'Глава 7',
          nextSceneId: 'ch7-war-start',
          effects: [{ stat: 'reputation', value: 15 }],
        },
      ],
    },
    {
      id: 'ch6-ending-merge',
      chapterId: ID,
      title: 'Концовка: Слияние',
      text: 'Вы приняли протокол Комплекса. Часть вас теперь в облаке. Глава 6 завершена.',
      choices: [
        {
          id: 'ch6-merge-ch7',
          text: 'Глава 7',
          nextSceneId: 'ch7-war-start',
          unlockMystery: true,
        },
      ],
    },
  ],
}
