import type { Chapter } from '../../../types/game'

const ID = 'chapter-2'

export const chapter02: Chapter = {
  id: ID,
  number: 2,
  title: 'Похищение учёным',
  startSceneId: 'ch2-kidnap-start',
  scenes: [
    {
      id: 'ch2-kidnap-start',
      chapterId: ID,
      title: 'Фургон у метро',
      text: [
        'Утро после смены. Учёная ждёт у станции «Грустная» с фургоном без номеров.',
        '«Пингвиноид, мне нужен ваш биопрофиль. Это наука. Или похищение. Зависит от настроения».',
        'Пацаваца смотрит из переулка. Лёня кричит с крыши: «Гражданин, не садись в фургон без договора!»',
      ],
      choices: [
        {
          id: 'ch2-volunteer',
          text: 'Согласиться — добровольный подопытный',
          nextSceneId: 'ch2-lab-van',
          meetCharacters: ['scientist-female', 'patsavatsa'],
          changeRelationship: { characterId: 'scientist-female', delta: 20 },
        },
        {
          id: 'ch2-escape',
          text: 'Бежать в метро',
          nextSceneId: 'ch2-chase',
        },
        {
          id: 'ch2-side-lenya',
          text: 'Побочное: Слушать Лёню',
          nextSceneId: 'ch2-side-lenya',
          meetCharacters: ['lenya-hero'],
        },
      ],
    },
    {
      id: 'ch2-side-lenya',
      chapterId: ID,
      title: 'Побочное: Речь Лёни',
      text: 'Лёня дарит фиджет-спинер: «На случай правосудия». Вы чувствуете себя героем на 12%.',
      choices: [
        {
          id: 'ch2-lenya-van',
          text: 'Всё равно сесть в фургон',
          nextSceneId: 'ch2-lab-van',
          meetCharacters: ['scientist-female'],
        },
        {
          id: 'ch2-lenya-run',
          text: 'Бежать с спинером',
          nextSceneId: 'ch2-chase',
          effects: [{ stat: 'mood', value: 5 }],
        },
      ],
    },
    {
      id: 'ch2-chase',
      chapterId: ID,
      title: 'Погоня',
      text: 'Вы ныряете в метро. Учёная не отстаёт. Пассажиры снимают на телефоны: «Контент».',
      choices: [
        {
          id: 'ch2-tunnel',
          text: 'Сбежать через тоннель (побочное)',
          nextSceneId: 'ch2-side-tunnel',
        },
        {
          id: 'ch2-caught',
          text: 'Попасться — но с уликами',
          nextSceneId: 'ch2-ending-escape',
          grantClues: ['scientist-device'],
        },
      ],
    },
    {
      id: 'ch2-side-tunnel',
      chapterId: ID,
      title: 'Побочное: Тайный тоннель',
      text: 'Забытый тоннель ведёт к шлюзу Комплекса. Пацаваца уже там. Молчит. Но кивает.',
      choices: [
        {
          id: 'ch2-tunnel-end',
          text: 'Выйти к лаборатории',
          nextSceneId: 'ch3-lab-start',
          meetCharacters: ['patsavatsa'],
        },
      ],
    },
    {
      id: 'ch2-lab-van',
      chapterId: ID,
      title: 'В фургоне',
      text: 'Учёная берёт образец перьев. «Вы уникальны. Как батат в мире кетчупа».',
      choices: [
        {
          id: 'ch2-cooperate',
          text: 'Сотрудничать',
          nextSceneId: 'ch2-ending-volunteer',
        },
        {
          id: 'ch2-betray',
          text: 'Предать — позвонить в МК',
          nextSceneId: 'ch2-ending-betray',
          changeRelationship: { characterId: 'scientist-female', delta: -40 },
        },
      ],
    },
    {
      id: 'ch2-ending-volunteer',
      chapterId: ID,
      title: 'Концовка: Добровольный подопытный',
      text: 'Глава 2 завершена. Учёная доверяет вам. Следующая остановка — гомозвериная лаборатория.',
      choices: [{ id: 'ch2-to-ch3', text: 'Глава 3', nextSceneId: 'ch3-lab-start' }],
    },
    {
      id: 'ch2-ending-escape',
      chapterId: ID,
      title: 'Концовка: Побег с уликами',
      text: 'Вы сбежали с прибором учёной. Комплекс заинтересован. Глава 2 завершена.',
      choices: [
        {
          id: 'ch2-esc-ch3',
          text: 'Глава 3 — проникновение',
          nextSceneId: 'ch3-lab-start',
          unlockMystery: true,
        },
      ],
    },
    {
      id: 'ch2-ending-betray',
      chapterId: ID,
      title: 'Концовка: Предательство',
      text: 'МК арестовала учёную. Вы получили деньги. Союз Мусорщиков разочарован.',
      choices: [
        {
          id: 'ch2-bet-ch3',
          text: 'Глава 3 — под контролем МК',
          nextSceneId: 'ch3-lab-start',
          effects: [{ stat: 'money', value: 30 }, { stat: 'reputation', value: -10 }],
        },
      ],
    },
  ],
}
