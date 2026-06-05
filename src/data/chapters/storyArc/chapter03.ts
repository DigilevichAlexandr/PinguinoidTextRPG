import type { Chapter } from '../../../types/game'

const ID = 'chapter-3'

export const chapter03: Chapter = {
  id: ID,
  number: 3,
  title: 'Гомозвериная лаборатория',
  startSceneId: 'ch3-lab-start',
  scenes: [
    {
      id: 'ch3-lab-start',
      chapterId: ID,
      title: 'Лаборатория «Гомо+»',
      text: [
        'Подземный комплекс. Неон: «Гомозверь — следующий шаг эволюции (после батата)».',
        'Учёный в белом халате: «Добро пожаловать. Здесь человек встречается со зверем. Иногда — в одном теле».',
        'Из клетки смотрит гомозверь Семён. У него глаза человека и лапы овцы.',
      ],
      choices: [
        {
          id: 'ch3-explore',
          text: 'Исследовать сектор клеток',
          nextSceneId: 'ch3-cages',
          meetCharacters: ['scientist-male'],
        },
        {
          id: 'ch3-server',
          text: 'Побочное: Серверная',
          nextSceneId: 'ch3-side-server',
        },
        {
          id: 'ch3-zyuzya',
          text: 'Побочное: Найти Зюзю в лаборатории',
          nextSceneId: 'ch3-side-zyuzya',
        },
      ],
    },
    {
      id: 'ch3-side-zyuzya',
      chapterId: ID,
      title: 'Побочное: Зюзя в клетке',
      text: 'Зюзю ошибочно поместили в сектор гомозверей. Она блеет юридически грамотно.',
      choices: [
        {
          id: 'ch3-free-zyuzya',
          text: 'Освободить Зюзю',
          nextSceneId: 'ch3-cages',
          changeRelationship: { characterId: 'sheep-zyuzya', delta: 25 },
          recruitCompanion: 'sheep-zyuzya',
        },
      ],
    },
    {
      id: 'ch3-side-server',
      chapterId: ID,
      title: 'Побочное: Архив',
      text: 'Вы копируете данные на флешку из 2019 года. «Проект Гомо+ — одобрен Комплексом».',
      choices: [
        {
          id: 'ch3-server-cages',
          text: 'К клеткам',
          nextSceneId: 'ch3-cages',
          grantClues: ['homo-archive'],
        },
      ],
    },
    {
      id: 'ch3-cages',
      chapterId: ID,
      title: 'Сектор клеток',
      text: 'Семён шепчет: «Выпусти нас. Или стань семнадцатым экспериментом».',
      choices: [
        {
          id: 'ch3-destroy',
          text: 'Устроить саботаж — разрушить лабораторию',
          nextSceneId: 'ch3-ending-destroy',
          startCombat: 'garbage-bot',
        },
        {
          id: 'ch3-join',
          text: 'Стать соучастником исследований',
          nextSceneId: 'ch3-ending-join',
          changeRelationship: { characterId: 'scientist-male', delta: 20 },
        },
        {
          id: 'ch3-leak',
          text: 'Слить данные Союзу Мусорщиков',
          nextSceneId: 'ch3-ending-leak',
          effects: [{ stat: 'reputation', value: 12 }],
        },
      ],
    },
    {
      id: 'ch3-ending-destroy',
      chapterId: ID,
      title: 'Концовка: Лаборатория разрушена',
      text: 'Взрыв спокойный, бюрократичный. Комплекс отправит штраф. Но клетки пусты. Глава 3 завершена.',
      choices: [{ id: 'ch3-to-ch4', text: 'Глава 4: Бар', nextSceneId: 'ch4-bar-start' }],
    },
    {
      id: 'ch3-ending-join',
      chapterId: ID,
      title: 'Концовка: Соучастник',
      text: 'Вы подписали NDA на 400 страниц. Гомозвери благодарны. Глава 3 завершена.',
      choices: [{ id: 'ch3-join-ch4', text: 'Глава 4', nextSceneId: 'ch4-bar-start' }],
    },
    {
      id: 'ch3-ending-leak',
      chapterId: ID,
      title: 'Концовка: Утечка',
      text: 'Союз публикует отчёт. Город в шоке. МК теряет лицо. Глава 3 завершена.',
      choices: [{ id: 'ch3-leak-ch4', text: 'Глава 4', nextSceneId: 'ch4-bar-start' }],
    },
  ],
}
