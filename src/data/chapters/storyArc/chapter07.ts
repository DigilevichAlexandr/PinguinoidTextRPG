import type { Chapter } from '../../../types/game'

const ID = 'chapter-7'

export const chapter07: Chapter = {
  id: ID,
  number: 7,
  title: 'Война за урожай',
  startSceneId: 'ch7-war-start',
  scenes: [
    {
      id: 'ch7-war-start',
      chapterId: ID,
      title: 'Бататные поля',
      text: [
        'Рассвет. Морковные танки (тракторы) на горизонте. Мистер Морковка: «Сдаётесь? Урожай будет моим».',
        'Марк затачивает швабру. Зюзя блеет боевой гимн. Дима прячет бататы в бункере.',
      ],
      choices: [
        {
          id: 'ch7-fight',
          text: 'Защищать поля',
          nextSceneId: 'ch7-battle',
          startCombat: 'reality-bleach-agent',
        },
        {
          id: 'ch7-diplomacy',
          text: 'Переговоры на мосту',
          nextSceneId: 'ch7-bridge',
        },
        {
          id: 'ch7-side-pigeons',
          text: 'Побочное: Союз с голубями',
          nextSceneId: 'ch7-side-pigeons',
        },
      ],
    },
    {
      id: 'ch7-side-pigeons',
      chapterId: ID,
      title: 'Побочное: Голубиный союз',
      text: 'Король Голубей объявляет эмбарго на крошки для Морковки. Мелочь, но приятно.',
      choices: [
        {
          id: 'ch7-pigeons-battle',
          text: 'В бой',
          nextSceneId: 'ch7-battle',
          effects: [{ stat: 'reputation', value: 5 }],
        },
      ],
    },
    {
      id: 'ch7-battle',
      chapterId: ID,
      title: 'Битва',
      text: 'Нестандартный конфликт. Бататы летят. Морковки падают. Никто не умирает — только репутация.',
      choices: [
        {
          id: 'ch7-batat-win',
          text: 'Победа батата',
          nextSceneId: 'ch7-ending-batat',
        },
        {
          id: 'ch7-carrot-win',
          text: 'Отступить — победа моркови',
          nextSceneId: 'ch7-ending-carrot',
        },
      ],
    },
    {
      id: 'ch7-bridge',
      chapterId: ID,
      title: 'Мост переговоров',
      text: 'Морковка и вы делите карту полей. 50/50. Скучно, но мирно.',
      choices: [
        {
          id: 'ch7-treaty',
          text: 'Подписать договор',
          nextSceneId: 'ch7-ending-treaty',
        },
      ],
    },
    {
      id: 'ch7-ending-batat',
      chapterId: ID,
      title: 'Концовка: Победа батата',
      text: 'Поля спасены. Морковка в бегах. Глава 7 завершена.',
      choices: [{ id: 'ch7-to-ch8', text: 'Глава 8: Маска', nextSceneId: 'ch8-mask-start' }],
    },
    {
      id: 'ch7-ending-carrot',
      chapterId: ID,
      title: 'Концовка: Победа моркови',
      text: 'Морковка контролирует 70% урожая. Вы сопротивляетесь из подполья. Глава 7 завершена.',
      choices: [
        {
          id: 'ch7-car-ch8',
          text: 'Глава 8',
          nextSceneId: 'ch8-mask-start',
          effects: [{ stat: 'mood', value: -10 }],
        },
      ],
    },
    {
      id: 'ch7-ending-treaty',
      chapterId: ID,
      title: 'Концовка: Договор 50/50',
      text: 'Батат и морковь сосуществуют. Революционно скучно. Глава 7 завершена.',
      choices: [{ id: 'ch7-tr-ch8', text: 'Глава 8', nextSceneId: 'ch8-mask-start' }],
    },
  ],
}
