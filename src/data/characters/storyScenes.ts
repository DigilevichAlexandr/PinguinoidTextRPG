import type { Choice, Scene } from '../../types/game'
import { RETURN_TO_CITY_SCENE_ID } from '../../constants/story'

function backToCity(id: string, text: string, extra?: Partial<Choice>): Choice {
  return {
    id,
    text,
    nextSceneId: RETURN_TO_CITY_SCENE_ID,
    returnToExplore: true,
    ...extra,
  }
}

/** Сцены, связанные с персонажами и отношениями */
export const CHARACTER_SCENES: Scene[] = [
  {
    id: 'return-to-city',
    chapterId: 'characters',
    title: '',
    text: '',
    choices: [],
  },
  {
    id: 'dima-trust',
    chapterId: 'characters',
    title: 'Доверие Димы',
    text: [
      'Дима смотрит на тебя с надеждой. «Ты единственный, кому я могу доверять на свалке», — говорит он.',
      'Его вера в тебя ощущается почти физически — тяжёлой и тёплой одновременно.',
    ],
    choices: [
      backToCity('dima-promise', 'Пообещать, что не подведёшь', {
        changeRelationship: { characterId: 'young-dima', delta: 20 },
        effects: [{ stat: 'reputation', value: 5 }],
      }),
      backToCity('dima-honest', 'Честно сказать, что не уверен', {
        changeRelationship: { characterId: 'young-dima', delta: 5 },
      }),
    ],
  },
  {
    id: 'mark-advice',
    chapterId: 'characters',
    title: 'Совет Марка',
    text: 'Марк затягивает сигарету без огня. «Слушай, пингвин. В этом городе выживают те, кто помнит, кому верить, а кому — нет.»',
    choices: [
      backToCity('mark-listen', 'Внимательно выслушать', {
        changeRelationship: { characterId: 'veteran-mark', delta: 15 },
        effects: [{ stat: 'mood', value: 3 }],
      }),
      backToCity('mark-dismiss', 'Отмахнуться — сам разберусь', {
        changeRelationship: { characterId: 'veteran-mark', delta: -10 },
      }),
    ],
  },
  {
    id: 'scientist-offer',
    chapterId: 'characters',
    title: 'Предложение учёной',
    text: [
      'Учёная протягивает тебе странный прибор. «С его помощью мы можем отследить энерговампиров. Но мне нужен напарник.»',
      'Она смотрит прямо в глаза — редкость для Грустнограда.',
    ],
    choices: [
      {
        id: 'scientist-accept',
        text: 'Согласиться помочь в расследовании',
        nextSceneId: 'mystery-first-sign',
        changeRelationship: { characterId: 'scientist-female', delta: 25 },
        unlockMystery: true,
        grantClues: ['scientist-device'],
      },
      backToCity('scientist-decline', 'Отказаться — слишком опасно', {
        changeRelationship: { characterId: 'scientist-female', delta: -15 },
      }),
    ],
  },
  {
    id: 'lenya-inspiration',
    chapterId: 'characters',
    title: 'Вдохновение Лёни',
    text: 'Лёня взбирается на помойку, как на трибуну. «Граждане Грустнограда! Завтра может быть лучше, если мы начнём сегодня!»',
    choices: [
      backToCity('lenya-cheer', 'Поддержать его речь', {
        changeRelationship: { characterId: 'lenya-hero', delta: 20 },
        effects: [
          { stat: 'mood', value: 10 },
          { stat: 'reputation', value: 3 },
        ],
      }),
      backToCity('lenya-silent', 'Молча уйти — стыдно за обоих', {
        changeRelationship: { characterId: 'lenya-hero', delta: -5 },
        effects: [{ stat: 'mood', value: -3 }],
      }),
    ],
  },
  {
    id: 'zyuzya-comfort',
    chapterId: 'characters',
    title: 'Утешение Зюзи',
    text: 'Овечка Зюзя прижимается к тебе и тихо блеет. В этом звуке нет слов, но есть что-то, чего в Грустнограде давно не хватало — искренность.',
    choices: [
      backToCity('zyuzya-pet', 'Погладить и поблагодарить', {
        changeRelationship: { characterId: 'sheep-zyuzya', delta: 15 },
        effects: [
          { stat: 'mood', value: 8 },
          { stat: 'hunger', value: -5 },
        ],
      }),
      backToCity('zyuzya-recruit', 'Предложить путешествовать вместе', {
        changeRelationship: { characterId: 'sheep-zyuzya', delta: 10 },
        recruitCompanion: 'sheep-zyuzya',
        requiresRelationship: { characterId: 'sheep-zyuzya', min: 10 },
      }),
    ],
  },
  {
    id: 'betrayal-fallout',
    chapterId: 'characters',
    title: 'Последствия предательства',
    text: [
      'Новости о твоём поступке разлетелись по Грустнограду быстрее, чем запах с утренней свалки.',
      'Те, кому ты когда-то доверял, теперь смотрят иначе.',
    ],
    choices: [
      backToCity('betrayal-accept', 'Принять последствия и идти дальше', {
        effects: [
          { stat: 'reputation', value: -15 },
          { stat: 'mood', value: -10 },
        ],
      }),
    ],
  },
]
