import type { Chapter } from '../../types/game'

const CHAPTER_ID = 'chapter-2'

export const chapter2: Chapter = {
  id: CHAPTER_ID,
  number: 2,
  title: 'Энерговампиры Мировой Корпорации',
  startSceneId: 'mystery-first-sign',
  scenes: [
    {
      id: 'mystery-first-sign',
      chapterId: CHAPTER_ID,
      title: 'Что-то не так',
      text: [
        'В поставтоматическом мире Мировой Корпорации даже отказ — продукт. После каждого «собеседования» из вас вытаскивают мотивацию, как батарейку из прототипа.',
        'Комплекс пишет: «Аномалия стабильна». Союз Мусорщиков пишет: «Друг, это не HR — это энерговампиры». Вы не знаете, кому верить. Знаете только, что батат на подоконнике завял от стресса.',
        'Телефон вибрирует. СМС без подписи: «Орден Опоздавших видел вас. Опоздайте на правду».',
      ],
      choices: [
        {
          id: 'investigate-sign',
          text: 'Расследовать. Жизнь и так абсурдна — добавим мистику',
          nextSceneId: 'mystery-empty-feeling',
          unlockMystery: true,
          advanceMysteryStage: 1,
          meetCharacters: ['scientist-female', 'patsavatsa'],
          effects: [{ stat: 'mood', value: -5 }],
        },
        {
          id: 'ignore-sign',
          text: 'Удалить СМС. Пингвин не верит в паранойю',
          nextSceneId: 'mystery-ignore',
          effects: [{ stat: 'mood', value: 3 }],
        },
      ],
    },
    {
      id: 'mystery-ignore',
      chapterId: CHAPTER_ID,
      title: 'Отрицание',
      text: [
        'Вы удаляете сообщение. Через час настроение падает на 10 пунктов без причины. Совпадение? Вы больше не уверены.',
        'На пороге — листовка: «Орден Опоздавших На Собеседование ищет тех, кто опоздал на жизнь». Адрес стёрт дождём.',
      ],
      choices: [
        {
          id: 'ignore-join',
          text: 'Всё равно расследовать',
          nextSceneId: 'mystery-empty-feeling',
          unlockMystery: true,
          advanceMysteryStage: 1,
        },
        {
          id: 'ignore-work',
          text: 'Искать обычную работу. Мистика подождёт',
          nextSceneId: 'mystery-crossroads',
        },
      ],
    },
    {
      id: 'mystery-empty-feeling',
      chapterId: CHAPTER_ID,
      title: 'Пустота',
      text: [
        'Вы вспоминаете: госпожа Снежинская в Центре занятости. Кристалл на столе. После каждого разговора с ней — пустота. Не усталость. Именно пустота.',
        'Гусиноид как-то сказал: «После HR-ов я неделю не мог есть пельмени. Это диагноз».',
        'В городе ходят слухи об «энергетических вампирах» — существа, питающиеся мотивацией. Смешно. Но ваше резюме бледнеет на глазах.',
      ],
      choices: [
        {
          id: 'check-resume',
          text: 'Проверить резюме',
          nextSceneId: 'mystery-drained-resume',
          grantClues: ['drained-resume'],
          advanceMysteryStage: 2,
        },
        {
          id: 'ask-gus',
          text: 'Встретиться с Гусиноидом в кафе',
          nextSceneId: 'mystery-gusinoid-tip',
        },
        {
          id: 'go-center-night',
          text: 'Пойти в Центр занятости вечером',
          nextSceneId: 'mystery-center-night',
        },
      ],
    },
    {
      id: 'mystery-drained-resume',
      chapterId: CHAPTER_ID,
      title: 'Улика: резюме',
      text: [
        'Резюме в руках — буквально бледное. Бумага холодная. В углу отпечаток губ. Оттенок помады: «Корпоративный бордо».',
        'Вы вспоминаете: Алина HR из «Синергии-Плюс» целовала резюме при встрече. «Ритуал принятия», — сказала она. Вы тогда засмеялись.',
        'Сейчас не смешно.',
      ],
      choices: [
        {
          id: 'resume-gus',
          text: 'Показать Гусиноиду',
          nextSceneId: 'mystery-gusinoid-tip',
        },
        {
          id: 'resume-order-flyer',
          text: 'Искать листовку Ордена',
          nextSceneId: 'mystery-find-flyer',
        },
      ],
    },
    {
      id: 'mystery-gusinoid-tip',
      chapterId: CHAPTER_ID,
      title: 'Гусиноид знает',
      text: [
        'Гусиноид в кафе «Последняя Зарплата». Он не заказывает — он ждёт. Увидев вас, шепчет: «Пельмень-7. Это я».',
        '«Энерговампиры — не легенда. Они в HR, в стартапах, в крипто-шаманах. Пьют “завтра начну” и “у меня получится”».',
        '«Алина HR — одна из них. Она управляет карьерой людей. Не помогает — кормится. Орден Опоздавших ищет таких. Нам нужны опоздавшие. Они видят больше».',
      ],
      choices: [
        {
          id: 'gus-join-order',
          text: 'Как найти Орден?',
          nextSceneId: 'mystery-find-flyer',
          grantClues: ['empty-motivation-jar'],
          advanceMysteryStage: 3,
        },
        {
          id: 'gus-skeptic',
          text: 'Это бред. Хотя резюме бледное…',
          nextSceneId: 'mystery-find-flyer',
          effects: [{ stat: 'mood', value: -3 }],
        },
      ],
    },
    {
      id: 'mystery-center-night',
      chapterId: CHAPTER_ID,
      title: 'Центр занятости ночью',
      text: [
        'Вечером «Ледяной Путь» закрыт. Но свет горит в подвале. Вы спускаетесь — лифт не работает с 2019, лестница работает всегда.',
        'За дверью — голоса. «Сегодня высосали 47 мотиваций. KPI выполнен».',
        'На полу — осколок кристалла. Вы подбираете. Внутри — чьё-то «хочу работать».',
      ],
      choices: [
        {
          id: 'take-shard',
          text: 'Взять осколок и уйти незамеченным',
          nextSceneId: 'mystery-find-flyer',
          grantClues: ['hr-crystal-shard'],
          advanceMysteryStage: 3,
          effects: [{ stat: 'health', value: -5 }, { stat: 'mood', value: -8 }],
        },
        {
          id: 'flee-basement',
          text: 'Убежать. Ноги знают больше головы',
          nextSceneId: 'mystery-empty-feeling',
          effects: [{ stat: 'mood', value: -10 }],
        },
      ],
    },
    {
      id: 'mystery-find-flyer',
      chapterId: CHAPTER_ID,
      title: 'Листовка Ордена',
      text: [
        'У метро «Грустная» — листовка под скотчем: «Орден Опоздавших На Собеседование. Мы те, кто пришёл, когда все ушли».',
        'Адрес: переулок Задержка, 15:04. «Стучите на 4 минуты позже назначенного».',
        'Вы опаздываете на 4 минуты. Дверь открыта сама.',
      ],
      choices: [
        {
          id: 'enter-order',
          text: 'Войти в убежище Ордена',
          nextSceneId: 'mystery-order-initiation',
          unlockLocations: ['order-hideout'],
          advanceMysteryStage: 4,
        },
      ],
    },
    {
      id: 'mystery-order-initiation',
      chapterId: CHAPTER_ID,
      title: 'Орден Опоздавших На Собеседование',
      text: [
        'Подвал бывшего кинотеатра «Премьера». Плакаты старых фильмов. На одном — «Опоздание», 1987.',
        'Агент «Опоздавший» сидит в кресле: «Вы пришли. Мы начали без вас. Это традиция».',
        'Сестра Задержка показывает архив: сотни имён. Все — «отклонены» с одинаковой формулировкой. Подпись одна: Алина HR.',
        '«Энерговампиры среди нас. Они не пьют кровь. Они пьют волю. Ваша задача — собрать улики и не опоздать на финал».',
      ],
      choices: [
        {
          id: 'join-order',
          text: 'Вступить в Орден',
          nextSceneId: 'mystery-order-briefing',
          grantClues: ['order-badge'],
          advanceMysteryStage: 5,
        },
        {
          id: 'refuse-order',
          text: 'Расследовать в одиночку',
          nextSceneId: 'mystery-order-briefing',
          effects: [{ stat: 'reputation', value: 3 }],
        },
      ],
    },
    {
      id: 'mystery-order-briefing',
      chapterId: CHAPTER_ID,
      title: 'Брифинг',
      text: [
        '«Три улики — и вы готовы к разоблачению. Резюме, кристалл, талон. Или визитка».',
        '«Вампир слабеет, когда кандидат видит правду. Правда — редкий навык. У вас он есть. Вы 14 месяцев без работы и ещё не сошли с ума. Полностью».',
        'Скрытая локация разблокирована: подвал Центра занятости. Там — логово. Ночью».',
      ],
      choices: [
        {
          id: 'briefing-investigate',
          text: 'Продолжить сбор улик',
          nextSceneId: 'mystery-investigation-hub',
          unlockLocations: ['hr-basement', 'rooftop-antenna'],
        },
      ],
    },
    {
      id: 'mystery-investigation-hub',
      chapterId: CHAPTER_ID,
      title: 'Доска расследования',
      text: [
        'Вы стоите перед доской расследования. Улики соединены ниткой красной — цвет отказа.',
        'Город Грустноград внезапно кажется не просто серым. Он — полем боя. Мотивация — ресурс. И кто-то его крадёт.',
        'Куда направите расследование?',
      ],
      choices: [
        {
          id: 'hub-scientist-help',
          text: 'Попросить Учёную провести анализ улик',
          nextSceneId: 'scientist-offer',
          requiresRelationship: { characterId: 'scientist-female', min: 20 },
        },
        {
          id: 'hub-companion-scout',
          text: 'Отправить спутника на разведку в метро',
          nextSceneId: 'mystery-metro-clue',
          requiresCompanion: 'young-dima',
          grantClues: ['interview-ticket-blood'],
          changeRelationship: { characterId: 'young-dima', delta: 10 },
        },
        {
          id: 'hub-metro',
          text: 'Обыскать метро ночью — там находят талоны',
          nextSceneId: 'mystery-metro-clue',
          hideIfClueFound: 'interview-ticket-blood',
        },
        {
          id: 'hub-rooftop',
          text: 'Подняться на крышу бизнес-центра — антенна HR-сигнала',
          nextSceneId: 'mystery-rooftop',
          requiresMysteryStage: { min: 4 },
        },
        {
          id: 'hub-confront',
          text: 'Достаточно улик. Идти в подвал',
          nextSceneId: 'mystery-basement-approach',
          requiresClues: ['drained-resume', 'hr-crystal-shard', 'order-badge'],
          requiresMysteryStage: { min: 5 },
        },
        {
          id: 'hub-wait',
          text: 'Ещё не готов. Вернуться к городу',
          nextSceneId: 'mystery-crossroads',
        },
      ],
    },
    {
      id: 'mystery-metro-clue',
      chapterId: CHAPTER_ID,
      title: 'Метро ночью',
      text: [
        'Ночное метро. Контролёрша Зинаида смотрит иначе — будто видит сквозь вас.',
        '«Талон B-666? Нашли под скамейкой. Ваш? …Не ваш. Но вам нужен».',
        'На талоне время: 15:04. Статус: «Мотивация — изъята».',
      ],
      choices: [
        {
          id: 'take-ticket',
          text: 'Забрать талон',
          nextSceneId: 'mystery-investigation-hub',
          grantClues: ['interview-ticket-blood'],
        },
      ],
    },
    {
      id: 'mystery-rooftop',
      chapterId: CHAPTER_ID,
      title: 'Крыша «Айсберг Плаза»',
      text: [
        'Крыша заброшенного бизнес-центра. Антенна. Не для связи — для «синхронизации карьерных решений».',
        'Охранник Пётр кивает: «Я знал. HR слишком улыбчивы. Подписывайтесь — я не видел».',
        'Вы находите визитку Алины HR. Обратная сторона — клыки.',
      ],
      choices: [
        {
          id: 'take-card',
          text: 'Взять визитку',
          nextSceneId: 'mystery-investigation-hub',
          grantClues: ['vampire-hr-card'],
          advanceMysteryStage: 5,
        },
      ],
    },
    {
      id: 'mystery-basement-approach',
      chapterId: CHAPTER_ID,
      title: 'Подвал',
      text: [
        'Подвал Центра занятости. Дверь без таблички. Изнутри — запах дешёвого кофе и чужих разочарований.',
        'Голос Алины HR: «Ещё один кандидат? Какой вкус у вашей мотивации? Горькая? Идеально».',
        'Орден шепчет в наушник (вы не носили наушник — они появились сами): «Не поддавайтесь. Смотрите на клыки. Не на улыбку».',
      ],
      choices: [
        {
          id: 'enter-lair',
          text: 'Войти. Разоблачить',
          nextSceneId: 'mystery-confrontation',
          advanceMysteryStage: 6,
        },
      ],
    },
    {
      id: 'mystery-confrontation',
      chapterId: CHAPTER_ID,
      title: 'Разоблачение',
      text: [
        'Алина HR в кабинете без окон. Кристалл пульсирует. За ней — полки с банками: «Мотивация. Собеседование #247».',
        '«Пингвиноид. Вы опоздали на собеседование с реальностью. Поздравляю — вы нашли нас».',
        'Вы кладёте улики на стол. Резюме. Осколок. Талон. Значок. Визитка. Кристалл трескается.',
        'Алина меняется. Улыбка остаётся. Глаза — нет: «Вы испортили KPI. Но я всё равно возьму ваше “завтра”».',
      ],
      choices: [
        {
          id: 'fight-vampire',
          text: 'Отказаться отдать мотивацию. Вслух',
          nextSceneId: 'mystery-victory',
          effects: [
            { stat: 'mood', value: 20 },
            { stat: 'reputation', value: 15 },
            { stat: 'health', value: -10 },
          ],
        },
        {
          id: 'negotiate-vampire',
          text: 'Договориться: «Я отдам мотивацию за работу»',
          nextSceneId: 'mystery-partial-deal',
          effects: [
            { stat: 'mood', value: -15 },
            { stat: 'money', value: 100 },
            { stat: 'reputation', value: -10 },
          ],
        },
      ],
    },
    {
      id: 'mystery-victory',
      chapterId: CHAPTER_ID,
      title: 'Победа',
      text: [
        'Алина рассыпается в пиксели PowerPoint. Не метафорически — буквально. Слайд «Спасибо за участие».',
        'Орден входит. Агент «Опоздавший»: «Вы не опоздали на главное. Редкость».',
        'Сестра Задержка: «Мотивация вернётся. Не сразу. Как пособие — с задержкой».',
        'Город не стал светлее. Но вы знаете: Грустноград — не только панельки. Это поле боя. И вы — не корм.',
        'Глава 2 завершена. Расследование продолжается в тени города.',
      ],
      choices: [
        {
          id: 'mystery-end',
          text: 'Продолжить жить. С открытыми глазами',
          nextSceneId: 'mystery-crossroads',
          advanceMysteryStage: 7,
        },
      ],
    },
    {
      id: 'mystery-partial-deal',
      chapterId: CHAPTER_ID,
      title: 'Сделка',
      text: [
        'Алина смеётся: «Прагматик. Беру 30% мотивации. Остальное — в рассрочку».',
        'Вы получаете 100 зубров и пустоту по утрам. Работа не приходит. Но деньги — да.',
        'Орден недоволен. Гусиноид: «Ты продал “завтра”. Дешево».',
        'Дело закрыто. Не полностью. Но закрыто.',
      ],
      choices: [
        {
          id: 'deal-end',
          text: 'Жить с последствиями',
          nextSceneId: 'mystery-crossroads',
          advanceMysteryStage: 7,
        },
      ],
    },
    {
      id: 'mystery-crossroads',
      chapterId: CHAPTER_ID,
      title: 'После расследования',
      text: [
        'Грустноград тот же. Маршрутка №47. Очередь в Центр занятости. Но теперь вы смотрите на улыбки иначе.',
        'Орден оставил канал связи: приходите, когда опоздаете на что-то важное. Вы — свой человек.',
        'Можно продолжить обычную жизнь: работа, город, сюжет. Или вернуться к доске расследования.',
      ],
      choices: [
        {
          id: 'cross-hub',
          text: 'Доска расследования',
          nextSceneId: 'mystery-investigation-hub',
          requiresMysteryStage: { min: 4, max: 6 },
        },
        {
          id: 'cross-story',
          text: 'Вернуться к обычной жизни',
          nextSceneId: 'mystery-crossroads',
        },
        {
          id: 'cross-restart-mystery',
          text: 'Начать расследование заново',
          nextSceneId: 'mystery-first-sign',
        },
      ],
    },
  ],
}
