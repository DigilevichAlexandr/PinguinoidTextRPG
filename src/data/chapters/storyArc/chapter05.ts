import type { Chapter } from '../../../types/game'

const ID = 'chapter-5'

export const chapter05: Chapter = {
  id: ID,
  number: 5,
  title: 'Бататный бизнес',
  startSceneId: 'ch5-business-start',
  scenes: [
    {
      id: 'ch5-business-start',
      chapterId: ID,
      title: 'Биржа Грустнограда',
      text: [
        'Экран мигает: «Батат +12%». Пингвиноидиха в костюме: «Пора строить империю».',
        'Мистер Морковка покупает рекламу напротив: «Морковь — король корнеплодов».',
      ],
      choices: [
        {
          id: 'ch5-farm',
          text: 'Открыть ферму',
          nextSceneId: 'ch5-farm-open',
          effects: [{ stat: 'money', value: -60 }],
        },
        {
          id: 'ch5-ai',
          text: 'Побочное: Патент Ай-Бататов',
          nextSceneId: 'ch5-side-patent',
        },
        {
          id: 'ch5-delivery',
          text: 'Побочное: Запустить доставку',
          nextSceneId: 'ch5-side-delivery',
        },
      ],
    },
    {
      id: 'ch5-side-patent',
      chapterId: ID,
      title: 'Побочное: Патент',
      text: 'Учёный регистрирует нейросеть вкуса. МК пытается украсть. Вы успеваете первыми.',
      choices: [
        {
          id: 'ch5-patent-farm',
          text: 'К ферме',
          nextSceneId: 'ch5-farm-open',
          effects: [{ stat: 'reputation', value: 8 }],
        },
      ],
    },
    {
      id: 'ch5-side-delivery',
      chapterId: ID,
      title: 'Побочное: Доставка',
      text: 'Дима на скутере везёт батат за 30 минут. Рекорд: 29 и судебный иск.',
      choices: [
        {
          id: 'ch5-del-farm',
          text: 'К ферме',
          nextSceneId: 'ch5-farm-open',
          changeRelationship: { characterId: 'young-dima', delta: 10 },
        },
      ],
    },
    {
      id: 'ch5-farm-open',
      chapterId: ID,
      title: 'Империя растёт',
      text: 'Ферма, бар, офис. Морковка объявляет ценовую войну. Спрос колеблется.',
      choices: [
        {
          id: 'ch5-monopoly',
          text: 'Монополия — скупить конкурентов',
          nextSceneId: 'ch5-ending-monopoly',
          effects: [{ stat: 'money', value: -50 }, { stat: 'reputation', value: 5 }],
        },
        {
          id: 'ch5-shared',
          text: 'Совместный рынок с Союзом',
          nextSceneId: 'ch5-ending-shared',
        },
        {
          id: 'ch5-bankrupt',
          text: 'Рискнуть всем — и проиграть',
          nextSceneId: 'ch5-ending-bankrupt',
        },
      ],
    },
    {
      id: 'ch5-ending-monopoly',
      chapterId: ID,
      title: 'Концовка: Монополия',
      text: 'Вы владеете 80% рынка батата. Морковка злится в прессе. Глава 5 завершена.',
      choices: [{ id: 'ch5-to-ch6', text: 'Глава 6', nextSceneId: 'ch6-return-start' }],
    },
    {
      id: 'ch5-ending-shared',
      chapterId: ID,
      title: 'Концовка: Совместный рынок',
      text: 'Союз и вы делите прилавки. Стабильность. Глава 5 завершена.',
      choices: [{ id: 'ch5-shared-ch6', text: 'Глава 6', nextSceneId: 'ch6-return-start' }],
    },
    {
      id: 'ch5-ending-bankrupt',
      chapterId: ID,
      title: 'Концовка: Банкротство',
      text: 'Деньги кончились. Но опыт остался. Гусиноид одолжил пельмени. Глава 5 завершена.',
      choices: [
        {
          id: 'ch5-bank-ch6',
          text: 'Глава 6',
          nextSceneId: 'ch6-return-start',
          effects: [{ stat: 'money', value: 20 }, { stat: 'mood', value: -8 }],
        },
      ],
    },
  ],
}
