import type { Chapter } from '../../../types/game'

const ID = 'chapter-8'

export const chapter08: Chapter = {
  id: ID,
  number: 8,
  title: 'Маска Илона',
  startSceneId: 'ch8-mask-start',
  scenes: [
    {
      id: 'ch8-mask-start',
      chapterId: ID,
      title: 'Космодром Грустнограда',
      text: [
        'Ракета «Батат-1» на стартовой площадке. Илон в маске пингвиноида: «Колонизируем Марс. Или хотя бы соседний двор».',
        'МК спонсирует трансляцию. Учёный шепчет: «За маской — не он. Или наоборот».',
      ],
      choices: [
        {
          id: 'ch8-investigate',
          text: 'Расследовать личность',
          nextSceneId: 'ch8-investigation',
        },
        {
          id: 'ch8-launch',
          text: 'Поддержать запуск',
          nextSceneId: 'ch8-launch-prep',
        },
        {
          id: 'ch8-side-hack',
          text: 'Побочное: Взломать трансляцию',
          nextSceneId: 'ch8-side-hack',
        },
      ],
    },
    {
      id: 'ch8-side-hack',
      chapterId: ID,
      title: 'Побочное: Взлом',
      text: 'На экранах вместо рекламы МК — мем с Зюзей. Город смеётся. Илон злится.',
      choices: [
        {
          id: 'ch8-hack-inv',
          text: 'К расследованию',
          nextSceneId: 'ch8-investigation',
          effects: [{ stat: 'reputation', value: 8 }],
        },
      ],
    },
    {
      id: 'ch8-investigation',
      chapterId: ID,
      title: 'Снять маску',
      text: 'За маской — двойник? Учёная? Сам Илон? Или голограмма Комплекса?',
      choices: [
        {
          id: 'ch8-real',
          text: 'Это настоящий Илон',
          nextSceneId: 'ch8-ending-real',
        },
        {
          id: 'ch8-fake',
          text: 'Это подстава МК',
          nextSceneId: 'ch8-ending-fake',
          startCombat: 'mk-ceo',
        },
        {
          id: 'ch8-complex',
          text: 'Это аватар Комплекса',
          nextSceneId: 'ch8-ending-complex',
          unlockMystery: true,
        },
      ],
    },
    {
      id: 'ch8-launch-prep',
      chapterId: ID,
      title: 'Подготовка к запуску',
      text: 'Обратный отсчёт. Батат в топливном баке — шутка или нет?',
      choices: [
        {
          id: 'ch8-launch-go',
          text: 'Запуск!',
          nextSceneId: 'ch8-ending-launch',
        },
        {
          id: 'ch8-launch-stop',
          text: 'Остановить — что-то не так',
          nextSceneId: 'ch8-investigation',
        },
      ],
    },
    {
      id: 'ch8-ending-real',
      chapterId: ID,
      title: 'Концовка: Настоящий Илон',
      text: 'Илон снимает маску: «Я люблю пингвиноидов. Серьёзно». Глава 8 завершена.',
      choices: [{ id: 'ch8-to-ch9', text: 'Глава 9', nextSceneId: 'ch9-cancel-start' }],
    },
    {
      id: 'ch8-ending-fake',
      chapterId: ID,
      title: 'Концовка: Подстава МК',
      text: 'МК разоблачена. Ракета — декорация. Глава 8 завершена.',
      choices: [
        {
          id: 'ch8-fake-ch9',
          text: 'Глава 9',
          nextSceneId: 'ch9-cancel-start',
          effects: [{ stat: 'reputation', value: 12 }],
        },
      ],
    },
    {
      id: 'ch8-ending-complex',
      chapterId: ID,
      title: 'Концовка: Аватар Комплекса',
      text: 'Маска растворяется в пикселях. Комплекс говорит вашим голосом. Глава 8 завершена.',
      choices: [{ id: 'ch8-com-ch9', text: 'Глава 9', nextSceneId: 'ch9-cancel-start' }],
    },
    {
      id: 'ch8-ending-launch',
      chapterId: ID,
      title: 'Концовка: Запуск',
      text: 'Ракета взлетает. Куда — неизвестно. Грустноград аплодирует. Глава 8 завершена.',
      choices: [
        {
          id: 'ch8-launch-ch9',
          text: 'Глава 9',
          nextSceneId: 'ch9-cancel-start',
          effects: [{ stat: 'mood', value: 15 }],
        },
      ],
    },
  ],
}
