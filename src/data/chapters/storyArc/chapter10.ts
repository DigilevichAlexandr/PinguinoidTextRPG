import type { Chapter, Scene } from '../../../types/game'
import { ENDING_RESOLVER_SCENE_ID, STORY_ENDINGS } from '../../story/endings'

const ID = 'chapter-10'

const finalScenes: Scene[] = STORY_ENDINGS.map((ending) => ({
  id: `ch10-final-${ending.id}`,
  chapterId: ID,
  title: `Финал: ${ending.title}`,
  text: ending.text,
  choices: [
    {
      id: `ch10-credits-${ending.id}`,
      text: 'Титры',
      nextSceneId: 'ch10-credits',
    },
  ],
}))

export const chapter10: Chapter = {
  id: ID,
  number: 10,
  title: 'Выбор будущего мира',
  startSceneId: 'ch10-future-start',
  scenes: [
    {
      id: 'ch10-future-start',
      chapterId: ID,
      title: 'Три двери',
      text: [
        'Комплекс открывает портал. Три двери: «Труд», «Свобода», «Слияние».',
        'Все герои собрались. Пингвиноид стоит перед выбором, который изменит Грустноград навсегда.',
        'Учёная: «Мы прошли путь от мусорного бака до судьбы мира. Ваши решения за 9 глав определят финал».',
      ],
      choices: [
        {
          id: 'ch10-door-work',
          text: 'Дверь «Труд» — мир занятости',
          nextSceneId: 'ch10-path-work',
        },
        {
          id: 'ch10-door-freedom',
          text: 'Дверь «Свобода» — мир без Комплекса',
          nextSceneId: 'ch10-path-freedom',
        },
        {
          id: 'ch10-door-merge',
          text: 'Дверь «Слияние»',
          nextSceneId: 'ch10-path-merge',
        },
        {
          id: 'ch10-side-farewell',
          text: 'Побочное: Попрощаться с каждым героем',
          nextSceneId: 'ch10-side-farewell',
        },
      ],
    },
    {
      id: 'ch10-side-farewell',
      chapterId: ID,
      title: 'Побочное: Прощание',
      text: 'Лёня обнимает. Марк кивает. Зюзя блеет. Дима дарит последний батат. Вы готовы.',
      choices: [
        {
          id: 'ch10-farewell-back',
          text: 'К выбору',
          nextSceneId: 'ch10-future-start',
          effects: [{ stat: 'mood', value: 10 }],
        },
      ],
    },
    {
      id: 'ch10-path-work',
      chapterId: ID,
      title: 'Путь труда',
      text: 'Комплекс предлагает: каждый получит работу. Идеальную. Навсегда. Без выходных.',
      choices: [
        {
          id: 'ch10-work-accept',
          text: 'Принять — утопия занятости',
          nextSceneId: ENDING_RESOLVER_SCENE_ID,
        },
        {
          id: 'ch10-work-reform',
          text: 'Реформировать Комплекс',
          nextSceneId: ENDING_RESOLVER_SCENE_ID,
        },
      ],
    },
    {
      id: 'ch10-path-freedom',
      chapterId: ID,
      title: 'Путь свободы',
      text: 'Разрушить Комплекс. Риск хаоса. Но и риск настоящей жизни.',
      choices: [
        {
          id: 'ch10-freedom-destroy',
          text: 'Уничтожить Комплекс',
          nextSceneId: ENDING_RESOLVER_SCENE_ID,
          startCombat: 'employment-complex',
        },
        {
          id: 'ch10-freedom-balance',
          text: 'Ослабить, не уничтожать',
          nextSceneId: ENDING_RESOLVER_SCENE_ID,
        },
      ],
    },
    {
      id: 'ch10-path-merge',
      chapterId: ID,
      title: 'Путь слияния',
      text: 'Стать частью Комплекса. Коллективное сознание Грустнограда.',
      choices: [
        {
          id: 'ch10-merge-yes',
          text: 'Слиться',
          nextSceneId: ENDING_RESOLVER_SCENE_ID,
          unlockMystery: true,
        },
        {
          id: 'ch10-merge-no',
          text: 'Отказаться — вернуться к дверям',
          nextSceneId: 'ch10-future-start',
        },
      ],
    },
    ...finalScenes,
    {
      id: 'ch10-credits',
      chapterId: ID,
      title: 'Титры',
      text: [
        'Спасибо за игру в Pinguinoid Text RPG.',
        'Вы прошли все 10 глав. В игре 19 концовок — попробуйте другие решения!',
        'Батат победил. Или нет. Зависит от вас.',
      ],
      choices: [],
    },
  ],
}
