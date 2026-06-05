import type { Chapter } from '../../../types/game'

const ID = 'chapter-1'

export const chapter01: Chapter = {
  id: ID,
  number: 1,
  title: 'Найденный за мусорным контейнером',
  startSceneId: 'ch1-found-behind-dumpster',
  scenes: [
    {
      id: 'ch1-found-behind-dumpster',
      chapterId: ID,
      title: 'Переулок контейнеров',
      text: [
        'Холод. Пластик. Запах вчерашнего города. Пингвиноид открывает глаза за мусорным контейнером №7.',
        'Память пуста, как бак в понедельник. Зато в кармане — смятый батат и ощущение, что вы важны. Каким-то образом.',
        'Шаги. Молодой мусорщик Дима заглядывает в контейнер: «Ого. Живой. И пингвин. Ну, почти».',
        'Бывалый мусорщик Марк курит воздух: «Дима, это либо находка века, либо штраф от Комплекса. Затащим на базу».',
      ],
      choices: [
        {
          id: 'ch1-go-union',
          text: 'Пойти с мусорщиками на базу Союза',
          nextSceneId: 'ch1-union-base',
          meetCharacters: ['young-dima', 'veteran-mark'],
          changeRelationship: { characterId: 'young-dima', delta: 15 },
        },
        {
          id: 'ch1-side-batat',
          text: 'Сначала спрятать батат (побочное)',
          nextSceneId: 'ch1-side-batat',
        },
        {
          id: 'ch1-run',
          text: 'Убежать — не доверять никому',
          nextSceneId: 'ch1-loner-path',
        },
      ],
    },
    {
      id: 'ch1-side-batat',
      chapterId: ID,
      title: 'Побочное: Спасти батат',
      text: 'Вы прячете батат в термос. Дима аплодирует: «Уважаю приоритеты». Марк вздыхает одобрительно.',
      choices: [
        {
          id: 'ch1-batat-union',
          text: 'Теперь идти на базу',
          nextSceneId: 'ch1-union-base',
          meetCharacters: ['young-dima', 'veteran-mark'],
          effects: [{ stat: 'mood', value: 5 }],
        },
      ],
    },
    {
      id: 'ch1-loner-path',
      chapterId: ID,
      title: 'Путь одиночки',
      text: 'Вы убегаете. Грустноград встречает серым рассветом и объявлением: «Работа.лед — 0 вакансий».',
      choices: [
        {
          id: 'ch1-loner-regret',
          text: 'Всё же вернуться к мусорщикам',
          nextSceneId: 'ch1-union-base',
          meetCharacters: ['young-dima', 'veteran-mark'],
          changeRelationship: { characterId: 'veteran-mark', delta: -5 },
        },
        {
          id: 'ch1-loner-mk',
          text: 'Позвонить в МК — сдать себя как аномалию',
          nextSceneId: 'ch1-ending-mk',
        },
      ],
    },
    {
      id: 'ch1-union-base',
      chapterId: ID,
      title: 'База Союза Мусорщиков',
      text: [
        'База пахнет надеждой и старым пластиком. Гусиноид читает устав вслух: «Последняя работа мира священна».',
        'Дима протягивает форму: «Вступай. У нас пельмени по пятницам и баки по понедельникам».',
      ],
      choices: [
        {
          id: 'ch1-join',
          text: 'Вступить в Союз',
          nextSceneId: 'ch1-first-shift',
          changeRelationship: { characterId: 'young-dima', delta: 20 },
          effects: [{ stat: 'reputation', value: 10 }],
        },
        {
          id: 'ch1-side-gus',
          text: 'Побочное: Помочь Гусиноиду с пельменями',
          nextSceneId: 'ch1-side-pelmen',
        },
        {
          id: 'ch1-refuse',
          text: 'Отказаться — остаться наблюдателем',
          nextSceneId: 'ch1-ending-freelance',
        },
      ],
    },
    {
      id: 'ch1-side-pelmen',
      chapterId: ID,
      title: 'Побочное: Пельмень-7',
      text: 'Вы находите пельмень-7 в морозилке. Гусиноид плачет от радости. Это победа Союза.',
      choices: [
        {
          id: 'ch1-pelmen-shift',
          text: 'Идти на первую смену',
          nextSceneId: 'ch1-first-shift',
          grantItems: [{ itemId: 'pelmeni-pack', quantity: 1 }],
          effects: [{ stat: 'mood', value: 8 }],
        },
      ],
    },
    {
      id: 'ch1-first-shift',
      chapterId: ID,
      title: 'Первая смена',
      text: [
        'Ночь. Контейнеры. Звёзды скрыты смогом. Марк учит сортировать: «Мечты — в синий, отчёты — в чёрный».',
        'К утру вы понимаете: мусор — это память города. И вы её хранитель.',
      ],
      choices: [
        {
          id: 'ch1-end-union',
          text: 'Принять судьбу союзника',
          nextSceneId: 'ch1-ending-union',
        },
        {
          id: 'ch1-meet-zyuzya',
          text: 'Побочное: Встретить овечку у контейнера',
          nextSceneId: 'ch1-side-zyuzya',
          meetCharacters: ['sheep-zyuzya'],
        },
      ],
    },
    {
      id: 'ch1-side-zyuzya',
      chapterId: ID,
      title: 'Побочное: Зюзя',
      text: 'Овечка Зюзя блеет из-под картона. «Ты хороший мусорщик», — без слов, но ясно.',
      choices: [
        {
          id: 'ch1-zyuzya-end',
          text: 'Завершить главу',
          nextSceneId: 'ch1-ending-union',
          changeRelationship: { characterId: 'sheep-zyuzya', delta: 15 },
        },
      ],
    },
    {
      id: 'ch1-ending-union',
      chapterId: ID,
      title: 'Концовка: Союзник Союза',
      text: 'Глава 1 завершена. Вы — мусорщик, друг Димы и ученик Марка. Впереди — похищение учёной.',
      choices: [
        {
          id: 'ch1-to-ch2',
          text: 'Глава 2: Похищение учёным',
          nextSceneId: 'ch2-kidnap-start',
        },
      ],
    },
    {
      id: 'ch1-ending-freelance',
      chapterId: ID,
      title: 'Концовка: Фрилансер по выживанию',
      text: 'Вы не вступили в Союз, но остались в городе. Путь одинок, зато свободен. Глава 1 завершена.',
      choices: [
        {
          id: 'ch1-freelance-ch2',
          text: 'Всё равно — глава 2',
          nextSceneId: 'ch2-kidnap-start',
          effects: [{ stat: 'reputation', value: -5 }],
        },
      ],
    },
    {
      id: 'ch1-ending-mk',
      chapterId: ID,
      title: 'Концовка: Донос в МК',
      text: 'МК записала вас как «актив №7». Репутация в Союзе уничтожена. Но доступ к технологиям открыт.',
      choices: [
        {
          id: 'ch1-mk-ch2',
          text: 'Глава 2 — уже под наблюдением',
          nextSceneId: 'ch2-kidnap-start',
          effects: [{ stat: 'reputation', value: -15 }, { stat: 'money', value: 20 }],
        },
      ],
    },
  ],
}
