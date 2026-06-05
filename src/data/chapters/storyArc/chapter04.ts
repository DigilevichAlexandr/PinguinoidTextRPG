import type { Chapter } from '../../../types/game'

const ID = 'chapter-4'

export const chapter04: Chapter = {
  id: ID,
  number: 4,
  title: 'Бар Пингвиноидов',
  startSceneId: 'ch4-bar-start',
  scenes: [
    {
      id: 'ch4-bar-start',
      chapterId: ID,
      title: 'Пустое помещение',
      text: [
        'Лёня стоит в пустом зале: «Здесь будет бар мечты! Коктейли с бататом! Сцена! Синергия!»',
        'Марк держит швабру как скипетр: «Я охрана. И советник по лужам».',
        'Аренда — 40 зубров в месяц. МК уже шлёт поздравление с «предстоящим банкротством».',
      ],
      choices: [
        {
          id: 'ch4-open',
          text: 'Открыть бар',
          nextSceneId: 'ch4-opening',
          effects: [{ stat: 'money', value: -40 }],
          changeRelationship: { characterId: 'lenya-hero', delta: 15 },
        },
        {
          id: 'ch4-side-cocktail',
          text: 'Побочное: Придумать коктейль «Ай-Батат»',
          nextSceneId: 'ch4-side-cocktail',
        },
        {
          id: 'ch4-sell-mk',
          text: 'Продать идею МК',
          nextSceneId: 'ch4-ending-sold',
        },
      ],
    },
    {
      id: 'ch4-side-cocktail',
      chapterId: ID,
      title: 'Побочное: Ай-Батат',
      text: 'Коктейль готов. Вкус — как будущее, но с привкусом корнеплода. Лёня плачет от счастья.',
      choices: [
        {
          id: 'ch4-cocktail-open',
          text: 'Открыть бар с фирменным напитком',
          nextSceneId: 'ch4-opening',
          effects: [{ stat: 'reputation', value: 5 }],
        },
      ],
    },
    {
      id: 'ch4-opening',
      chapterId: ID,
      title: 'Открытие',
      text: [
        'Первая ночь. Мусорщики, голуби, один айтишник. Бар живёт.',
        'На пороге — Мистер Морковка в костюме: «Смешная затея. Морковь переживёт вас».',
      ],
      choices: [
        {
          id: 'ch4-concert',
          text: 'Побочное: Концерт Лёни на крыше',
          nextSceneId: 'ch4-side-concert',
        },
        {
          id: 'ch4-carrot-deal',
          text: 'Предложить Морковке перемирие',
          nextSceneId: 'ch4-carrot-talk',
        },
        {
          id: 'ch4-legend',
          text: 'Игнорировать — строить легенду',
          nextSceneId: 'ch4-ending-legend',
        },
      ],
    },
    {
      id: 'ch4-side-concert',
      chapterId: ID,
      title: 'Побочное: Концерт',
      text: 'Лёня поёт «Гимн батата». Город слышит. Репутация +10.',
      choices: [
        {
          id: 'ch4-concert-end',
          text: 'Завершить главу легендой',
          nextSceneId: 'ch4-ending-legend',
          effects: [{ stat: 'mood', value: 10 }, { stat: 'reputation', value: 10 }],
        },
      ],
    },
    {
      id: 'ch4-carrot-talk',
      chapterId: ID,
      title: 'Мистер Морковка',
      text: 'Морковка улыбается: «Я куплю бар. Или сожгу. Выберите метафору».',
      choices: [
        {
          id: 'ch4-burn',
          text: 'Поджечь бар ради страховки',
          nextSceneId: 'ch4-ending-burn',
          effects: [{ stat: 'money', value: 50 }],
        },
        {
          id: 'ch4-stand',
          text: 'Не продавать',
          nextSceneId: 'ch4-ending-legend',
        },
      ],
    },
    {
      id: 'ch4-ending-legend',
      chapterId: ID,
      title: 'Концовка: Легенда',
      text: 'Бар «Пингвиноид» — культовое место Грустнограда. Глава 4 завершена.',
      choices: [{ id: 'ch4-to-ch5', text: 'Глава 5: Бизнес', nextSceneId: 'ch5-business-start' }],
    },
    {
      id: 'ch4-ending-sold',
      chapterId: ID,
      title: 'Концовка: Продан МК',
      text: 'МК открыла «Синергия-Бар». Без батата. Лёня ушёл в подполье.',
      choices: [
        {
          id: 'ch4-sold-ch5',
          text: 'Глава 5',
          nextSceneId: 'ch5-business-start',
          effects: [{ stat: 'money', value: 80 }, { stat: 'mood', value: -10 }],
        },
      ],
    },
    {
      id: 'ch4-ending-burn',
      chapterId: ID,
      title: 'Концовка: Страховка',
      text: 'Бар сгорел «случайно». Деньги есть. Совесть — в процессе доставки.',
      choices: [{ id: 'ch4-burn-ch5', text: 'Глава 5', nextSceneId: 'ch5-business-start' }],
    },
  ],
}
