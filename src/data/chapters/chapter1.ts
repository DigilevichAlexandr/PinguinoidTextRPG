import type { Chapter } from '../../types/game'

const CHAPTER_ID = 'chapter-1'

export const chapter1: Chapter = {
  id: CHAPTER_ID,
  number: 1,
  title: 'Пингвиноид и последняя работа мира',
  startSceneId: 'wake-up',
  scenes: [
    {
      id: 'wake-up',
      chapterId: CHAPTER_ID,
      title: 'Сектор Грустноград · Квартира 12',
      text: [
        'Пингвиноид просыпается в поставтоматическом мире. За окном — Грустноград: сектор, где Комплекс следит за порядком, Мировая Корпорация за метриками, а Союз Мусорщиков — за баками.',
        'На подоконнике батат — единственный урожай, который не отменили алгоритмы. Будильник орёт слоган МК: «Начни день с синергии!» — бесплатно, удалить нельзя.',
        'На столе — чашка со вчерашним чаем и записка от Гусиноида из Союза Мусорщиков: «Пельмень-7. Заходи. Последняя работа мира не ждёт. Ну, почти».',
        'Вы — искусственно созданный пингвин. Мир автоматизирован. Работа одна. Утро началось.',
      ],
      choices: [
        {
          id: 'check-mail',
          text: 'Проверить почту',
          nextSceneId: 'mail-inbox',
          effects: [{ stat: 'mood', value: -2 }],
        },
        {
          id: 'open-job-site',
          text: 'Открыть сайт вакансий «Работа.лед»',
          nextSceneId: 'job-site-home',
          effects: [{ stat: 'hunger', value: 3 }],
        },
        {
          id: 'check-fridge',
          text: 'Посмотреть холодильник',
          nextSceneId: 'fridge-check',
        },
        {
          id: 'call-gusinoid',
          text: 'Позвонить другу Гусиноиду',
          nextSceneId: 'gusinoid-phone',
          effects: [{ stat: 'mood', value: 2 }],
        },
      ],
    },
    {
      id: 'mail-inbox',
      chapterId: CHAPTER_ID,
      title: 'Входящие',
      text: [
        'Почтовый ящик «МорозПочта» загружается 40 секунд. Три непрочитанных письма мигают красным, как глаза начальника в пятницу.',
        '1) «Ваша заявка отклонена» — от ООО «Синергия-Плюс».',
        '2) «Счёт за коммуналку» — Управляющая компания «Ледяной Двор».',
        '3) «Стань крипто-шаманом за 3 дня!» — от неизвестного отправителя с адресом shaman@blockchain.лед.',
      ],
      choices: [
        {
          id: 'read-rejection',
          text: 'Открыть письмо об отказе',
          nextSceneId: 'mail-rejection',
        },
        {
          id: 'read-bill',
          text: 'Открыть счёт за коммуналку',
          nextSceneId: 'mail-bill',
        },
        {
          id: 'read-crypto',
          text: 'Открыть предложение крипто-шамана',
          nextSceneId: 'mail-crypto-shaman',
        },
        {
          id: 'close-mail',
          text: 'Закрыть почту и заняться делом',
          nextSceneId: 'morning-crossroads',
        },
      ],
    },
    {
      id: 'mail-rejection',
      chapterId: CHAPTER_ID,
      title: 'Отказ',
      text: [
        '«Уважаемый кандидат! К сожалению, ваш опыт не соответствует нашим ожиданиям».',
        'Вы откликались на вакансию «Менеджер по счастью». В резюме вы честно написали: «Счастье не искал, но находил дважды — оба раза в акции на селёдку».',
        'HR добавил в копию: «Не звоните нам. Мы услышим».',
      ],
      choices: [
        {
          id: 'rejection-job-site',
          text: 'Залить боль вакансиями на «Работа.лед»',
          nextSceneId: 'job-site-home',
          effects: [{ stat: 'mood', value: -8 }],
        },
        {
          id: 'rejection-gusinoid',
          text: 'Позвонить Гусиноиду — пусть посочувствует',
          nextSceneId: 'gusinoid-phone',
          effects: [{ stat: 'mood', value: -5 }],
        },
        {
          id: 'rejection-fridge',
          text: 'Заесть горе. Открыть холодильник',
          nextSceneId: 'fridge-check',
          effects: [{ stat: 'mood', value: -3 }],
        },
      ],
    },
    {
      id: 'mail-bill',
      chapterId: CHAPTER_ID,
      title: 'Коммуналка',
      text: [
        'Счёт на 87 зубров. Позиция «Обслуживание лифта, который не работает с 2019 года» — 34 зубра.',
        'Внизу мелкий шрифт: «При просрочке отключим свет. Свет отключим символически — он и так мигает».',
        'На счёте 89 зубров пособия. Математика безработного жестока.',
      ],
      choices: [
        {
          id: 'pay-bill',
          text: 'Оплатить счёт сразу — иначе потом хуже',
          nextSceneId: 'bill-paid',
          effects: [
            { stat: 'money', value: -87 },
            { stat: 'mood', value: -10 },
            { stat: 'reputation', value: 3 },
          ],
        },
        {
          id: 'ignore-bill',
          text: 'Отложить. Сначала работа, потом счета',
          nextSceneId: 'bill-ignored',
          effects: [{ stat: 'mood', value: 3 }],
        },
      ],
    },
    {
      id: 'bill-paid',
      chapterId: CHAPTER_ID,
      title: 'Чистая совесть, пустой кошелёк',
      text: [
        'Платёж прошёл. На счету осталось 2 зубра. Два. Как оценки в аттестате, только без ностальгии.',
        'Зато сосед за стеной говорит: «Уважаю. Платишь вовремя — значит, человек».',
        'Голод напоминает о себе. Пора двигаться дальше.',
      ],
      choices: [
        {
          id: 'paid-continue',
          text: 'Продолжить утро',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'hunger', value: 8 }],
        },
      ],
    },
    {
      id: 'bill-ignored',
      chapterId: CHAPTER_ID,
      title: 'Отложенные проблемы',
      text: [
        'Вы закрываете письмо. Проблемы любят откладываться — они как соседи, которые «зайдут на минутку».',
        'Через час приходит SMS: «Ваш долг перед лифтом передан коллекторам. Лифт пока не работает, коллекторы — тоже».',
        'Настроение портится, но время ещё есть.',
      ],
      choices: [
        {
          id: 'ignored-continue',
          text: 'Искать работу, пока не пришли',
          nextSceneId: 'morning-crossroads',
          effects: [
            { stat: 'mood', value: -5 },
            { stat: 'reputation', value: -2 },
          ],
        },
      ],
    },
    {
      id: 'mail-crypto-shaman',
      chapterId: CHAPTER_ID,
      title: 'Крипто-шаман',
      text: [
        '«Дорогой искатель смысла! Блокчейн зовёт. Стань крипто-шаманом и проводи ритуалы ликвидности».',
        'Обязанности: жечь sage в офисе, читать whitepaper на рассвете, «ощущать вибрации рынка».',
        'Зарплата: 500 USDT + «доля в душе проекта». Опыт: «желательно прошлая жизнь в финтехе».',
      ],
      choices: [
        {
          id: 'crypto-interested',
          text: 'Записаться на «пробуждение портфеля»',
          nextSceneId: 'crypto-office',
          effects: [{ stat: 'mood', value: 5 }, { stat: 'reputation', value: -3 }],
        },
        {
          id: 'crypto-delete',
          text: 'Удалить письмо и сделать вид, что это спам',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'mood', value: 2 }, { stat: 'reputation', value: 2 }],
        },
        {
          id: 'crypto-job-site',
          text: 'Проверить, есть ли вакансия на «Работа.лед»',
          nextSceneId: 'vacancy-crypto-shaman',
          effects: [{ stat: 'mood', value: 3 }],
        },
      ],
    },
    {
      id: 'job-site-home',
      chapterId: CHAPTER_ID,
      title: 'Работа.лед',
      text: [
        'Сайт «Работа.лед» открывается баннером: «Найди работу мечты или хотя бы работу».',
        'Фильтр «Без опыта» выдаёт 3 результата. Фильтр «С опытом» — 0. Фильтр «С опытом 10 лет на junior» — внезапно много.',
        'Первые три вакансии бросаются в глаза.',
      ],
      choices: [
        {
          id: 'browse-janitor',
          text: 'Младший дворник — «опыт 10 лет»',
          nextSceneId: 'vacancy-janitor',
        },
        {
          id: 'browse-sofa',
          text: 'Тестировщик диванов — удалённо',
          nextSceneId: 'vacancy-sofa-tester',
        },
        {
          id: 'browse-crypto',
          text: 'Крипто-шаман — «гибридный офис»',
          nextSceneId: 'vacancy-crypto-shaman',
        },
        {
          id: 'browse-leave',
          text: 'Закрыть сайт. Глаза устали от абсурда',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'mood', value: -3 }],
        },
      ],
    },
    {
      id: 'vacancy-janitor',
      chapterId: CHAPTER_ID,
      title: 'Младший дворник',
      text: [
        'Вакансия: «Младший дворник в ЖК «Полярный Уют»».',
        'Требования: опыт работы дворником — 10 лет. Образование — высшее. Знание Excel, английского и «умение мирно сосуществовать с голубями-квадратными».',
        'Зарплата: 320 зубров. Внизу отзыв: «Работал 2 года, так и не понял, почему junior».',
      ],
      choices: [
        {
          id: 'apply-janitor',
          text: 'Откликнуться. 10 лет опыта — это же… вся жизнь?',
          nextSceneId: 'janitor-applied',
          effects: [
            { stat: 'mood', value: -5 },
            { stat: 'reputation', value: 2 },
          ],
        },
        {
          id: 'janitor-laugh',
          text: 'Посмеяться и посмотреть другие вакансии',
          nextSceneId: 'job-site-home',
          effects: [{ stat: 'mood', value: 5 }],
        },
        {
          id: 'janitor-share',
          text: 'Скинуть вакансию Гусиноиду — пусть тоже посмеётся',
          nextSceneId: 'gusinoid-janitor-joke',
          effects: [{ stat: 'mood', value: 8 }, { stat: 'reputation', value: 1 }],
        },
      ],
    },
    {
      id: 'vacancy-sofa-tester',
      chapterId: CHAPTER_ID,
      title: 'Тестировщик диванов',
      text: [
        '«Тестировщик диванов (удалённо/офис)» — компания «Мягкая Логика».',
        'Обязанности: лежать, сидеть, изредка вставать «для воспроизведения бага». Составлять отчёты: «диван скрипит на 3-й минуте просмотра сериала».',
        'Требования: «стрессоустойчивость, умение не засыпать на совещаниях — желательно, но не обязательно».',
        'Зарплата: 450 зубров + бесплатный чай на кухне.',
      ],
      choices: [
        {
          id: 'apply-sofa',
          text: 'Откликнуться. Наконец работа по профилю',
          nextSceneId: 'sofa-applied',
          effects: [
            { stat: 'mood', value: 10 },
            { stat: 'reputation', value: 3 },
          ],
        },
        {
          id: 'sofa-doubt',
          text: 'Почитать отзывы сотрудников',
          nextSceneId: 'sofa-reviews',
        },
        {
          id: 'sofa-back',
          text: 'Вернуться к списку вакансий',
          nextSceneId: 'job-site-home',
        },
      ],
    },
    {
      id: 'sofa-reviews',
      chapterId: CHAPTER_ID,
      title: 'Отзывы о «Мягкой Логике»',
      text: [
        'Отзыв 1: «Диваны тестируют вас, а не вы диваны».',
        'Отзыв 2: «За полгода я стал частью интерьера. Коллеги используют меня как подставку для ноутбука».',
        'Отзыв 3: «Зарплату платят вовремя. Это единственный плюс и единственный минус — вы понимаете, что остались».',
      ],
      choices: [
        {
          id: 'reviews-apply',
          text: 'Всё равно откликнуться',
          nextSceneId: 'sofa-applied',
          effects: [{ stat: 'mood', value: -3 }],
        },
        {
          id: 'reviews-flee',
          text: 'Спасибо, я пожалуй пас',
          nextSceneId: 'job-site-home',
          effects: [{ stat: 'mood', value: -2 }, { stat: 'health', value: 2 }],
        },
      ],
    },
    {
      id: 'vacancy-crypto-shaman',
      chapterId: CHAPTER_ID,
      title: 'Вакансия: крипто-шаман',
      text: [
        'Стартап «АураХолдинг» ищет крипто-шамана.',
        'KPI: «количество успешных ритуалов pump & hold». Инструменты: sage, MetaMask, кристалл из «Ледяного Каратэ».',
        'Собеседование проходит в подвале бывшего ДК «Белый Уголь». Дресс-код: «мистический casual».',
      ],
      choices: [
        {
          id: 'apply-crypto',
          text: 'Записаться на собеседование',
          nextSceneId: 'crypto-applied',
          effects: [
            { stat: 'mood', value: 7 },
            { stat: 'money', value: -5 },
            { stat: 'reputation', value: -4 },
          ],
        },
        {
          id: 'crypto-skeptic',
          text: 'Слишком мистично. Искать что-то нормальное',
          nextSceneId: 'job-site-home',
          effects: [{ stat: 'reputation', value: 3 }],
        },
      ],
    },
    {
      id: 'fridge-check',
      chapterId: CHAPTER_ID,
      title: 'Холодильник',
      text: [
        'Вы открываете холодильник. Он издаёт звук, как будто вздыхает от ваших жизненных решений.',
        'На полке — йогурт «Полярный» с истёкшим сроком годности вчера, хлеб и котлета, которую сосед назвал «последним шансом».',
        'На дверце записка: «Не ешь котлету. Серьёзно. — Гусиноид».',
      ],
      choices: [
        {
          id: 'eat-yogurt',
          text: 'Съесть йогурт. «Вчера» — это ещё не «давно»',
          nextSceneId: 'fridge-yogurt',
          effects: [
            { stat: 'hunger', value: -15 },
            { stat: 'health', value: -5 },
            { stat: 'mood', value: -3 },
          ],
        },
        {
          id: 'eat-bread',
          text: 'Поесть хлеб с маслом',
          nextSceneId: 'fridge-bread',
          effects: [
            { stat: 'hunger', value: -20 },
            { stat: 'mood', value: 5 },
            { stat: 'money', value: -2 },
          ],
        },
        {
          id: 'eat-cutlet',
          text: 'Съесть котлету, игнорируя предупреждение',
          nextSceneId: 'fridge-cutlet',
          effects: [
            { stat: 'hunger', value: -25 },
            { stat: 'health', value: -12 },
            { stat: 'mood', value: 8 },
          ],
        },
        {
          id: 'fridge-empty-mood',
          text: 'Закрыть холодильник и голодать достойно',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'hunger', value: 10 }, { stat: 'mood', value: -5 }],
        },
      ],
    },
    {
      id: 'fridge-yogurt',
      chapterId: CHAPTER_ID,
      title: 'Йогуртные будни',
      text: [
        'Йогурт был кислым. Вы убеждаете себя, что это ферменты и характер.',
        'Желудок пока молчит. Это хороший знак или тревожный — покажет ближайший час.',
      ],
      choices: [
        {
          id: 'yogurt-continue',
          text: 'Продолжить утро',
          nextSceneId: 'morning-crossroads',
        },
      ],
    },
    {
      id: 'fridge-bread',
      chapterId: CHAPTER_ID,
      title: 'Завтрак чемпиона',
      text: [
        'Хлеб с маслом — классика безработного среднего класса.',
        'Силы прибавились. Можно смотреть вакансии, не плача от голода.',
      ],
      choices: [
        {
          id: 'bread-continue',
          text: 'Продолжить утро',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'health', value: 3 }],
        },
      ],
    },
    {
      id: 'fridge-cutlet',
      chapterId: CHAPTER_ID,
      title: 'Котлета судьбы',
      text: [
        'Котлета оказалась съедобной. Либо Гусиноид перестраховался, либо вы стали сильнее духом.',
        'Через 20 минут телефон вибрирует. Гусиноид: «Ты ел котлету?! Ну ладно. Раз жив — помогу с работой».',
      ],
      choices: [
        {
          id: 'cutlet-gusinoid',
          text: 'Перезвонить Гусиноиду',
          nextSceneId: 'gusinoid-tip',
          effects: [{ stat: 'mood', value: 5 }],
        },
        {
          id: 'cutlet-continue',
          text: 'Продолжить утро в одиночку',
          nextSceneId: 'morning-crossroads',
        },
      ],
    },
    {
      id: 'gusinoid-phone',
      chapterId: CHAPTER_ID,
      title: 'Звонок Гусиноиду',
      text: [
        'Гусиноид берёт трубку на пятый гудок: «Я на совещании. Совещание — это когда я сижу в очереди в МФЦ».',
        '«Ну рассказывай, Пингвиноид. Опять HR-ы не ценят твой талант?»',
      ],
      choices: [
        {
          id: 'vent-to-gus',
          text: 'Выговориться о жизни и вакансиях',
          nextSceneId: 'gusinoid-support',
          effects: [{ stat: 'mood', value: 12 }],
        },
        {
          id: 'ask-gus-job',
          text: 'Попросить помочь с работой',
          nextSceneId: 'gusinoid-tip',
          grantItems: [{ itemId: 'pelmeni-pack', quantity: 1 }],
        },
        {
          id: 'ask-gus-money',
          text: 'Намекнуть на 15 зубров долга',
          nextSceneId: 'gusinoid-debt',
          effects: [{ stat: 'reputation', value: -3 }],
        },
      ],
    },
    {
      id: 'gusinoid-support',
      chapterId: CHAPTER_ID,
      title: 'Терапия по телефону',
      text: [
        'Гусиноид слушает 15 минут и говорит: «Ты не безработный. Ты — фрилансер по выживанию».',
        '«Главное — не ешь подозрительные котлеты и не становись крипто-шаманом. Хотя второе платит лучше».',
        'Становится легче. Друг — это бесплатный психолог с пером.',
      ],
      choices: [
        {
          id: 'support-tip',
          text: 'Спросить, нет ли конкретных вакансий',
          nextSceneId: 'gusinoid-tip',
        },
        {
          id: 'support-continue',
          text: 'Поблагодарить и продолжить день',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'reputation', value: 2 }],
        },
      ],
    },
    {
      id: 'gusinoid-tip',
      chapterId: CHAPTER_ID,
      title: 'Совет друга',
      text: [
        '«Слушай, в «Мягкой Логике» ищут тестировщика диванов. Мой кузен там лежит третий месяц — говорит, норм».',
        '«И ещё: не ходи к крипто-шаманам в подвал ДК. Там в прошлом месяце «зарплату» выплатили NFT кота».',
        '«А дворником тебя не возьмут — ты слишком честный. Это в резюме видно».',
        '«И держи пельмени. На черный день. Или на белый — всё равно серый».',
      ],
      choices: [
        {
          id: 'tip-sofa',
          text: 'Проверить вакансию тестировщика диванов',
          nextSceneId: 'vacancy-sofa-tester',
          effects: [{ stat: 'mood', value: 5 }],
        },
        {
          id: 'tip-job-site',
          text: 'Открыть «Работа.лед» и посмотреть всё',
          nextSceneId: 'job-site-home',
        },
        {
          id: 'tip-center',
          text: 'Пойти в Центр занятости — надёжнее',
          nextSceneId: 'employment-center',
          effects: [{ stat: 'reputation', value: 3 }],
        },
        {
          id: 'tip-union-yard',
          text: 'Заглянуть на базу Союза Мусорщиков',
          nextSceneId: 'union-yard',
          meetCharacters: ['young-dima', 'veteran-mark', 'lenya-hero'],
        },
      ],
    },
    {
      id: 'union-yard',
      chapterId: CHAPTER_ID,
      title: 'База Союза Мусорщиков',
      text: [
        'Двор завален контейнерами и надеждой. Молодой мусорщик Дима машет рукой: «Новенький? Класс! Мы как раз сортировали вчерашние мечты».',
        'Бывалый мусорщик Марк кивает из тени: «Не слушай его. Слушай меня. Или никого — но тогда точно Диму».',
        'На крыше контейнера стоит Лёня Герой Будущего и кричит: «Товарищи! Свалка — это не конец цивилизации, а её начало!»',
      ],
      choices: [
        {
          id: 'yard-dima',
          text: 'Познакомиться с Димой поближе',
          nextSceneId: 'dima-trust',
          changeRelationship: { characterId: 'young-dima', delta: 10 },
        },
        {
          id: 'yard-mark',
          text: 'Спросить совета у Марка',
          nextSceneId: 'mark-advice',
        },
        {
          id: 'yard-lenya',
          text: 'Послушать речь Лёни',
          nextSceneId: 'lenya-inspiration',
        },
        {
          id: 'yard-fight-bot',
          text: 'Помочь уладить бунт мусорного бота',
          nextSceneId: 'wake-up',
          startCombat: 'garbage-bot',
        },
        {
          id: 'yard-leave',
          text: 'Вернуться к делам',
          nextSceneId: 'wake-up',
        },
      ],
    },
    {
      id: 'gusinoid-debt',
      chapterId: CHAPTER_ID,
      title: 'Разговор о долге',
      text: [
        'Гусиноид затихает: «Пингвиноид, я тоже без работы. 15 зубров — это моя мечта о пицце».',
        '«Давай лучше вместе найдём тебе работу. Или мне. Идеально — обоим».',
        'Неловкость висит в воздухе, как запах соседской котлеты.',
      ],
      choices: [
        {
          id: 'debt-apologize',
          text: 'Извиниться и попросить совета',
          nextSceneId: 'gusinoid-tip',
          effects: [
            { stat: 'mood', value: -5 },
            { stat: 'reputation', value: 5 },
          ],
        },
        {
          id: 'debt-hangup',
          text: 'Быстро попрощаться',
          nextSceneId: 'morning-crossroads',
          effects: [
            { stat: 'mood', value: -8 },
            { stat: 'reputation', value: -5 },
          ],
        },
      ],
    },
    {
      id: 'gusinoid-janitor-joke',
      chapterId: CHAPTER_ID,
      title: 'Гусиноид смеётся',
      text: [
        'Гусиноид отвечает через минуту: «Junior дворник с 10 годами опыта — это же ты! Только без метлы».',
        '«Ладно, хватит страдать. Иди на «Работа.лед» всерьёз. Или к котлете. Котлета честнее».',
      ],
      choices: [
        {
          id: 'joke-job-site',
          text: 'Вернуться на «Работа.лед»',
          nextSceneId: 'job-site-home',
        },
        {
          id: 'joke-crossroads',
          text: 'Продолжить день',
          nextSceneId: 'morning-crossroads',
        },
      ],
    },
    {
      id: 'janitor-applied',
      chapterId: CHAPTER_ID,
      title: 'Отклик отправлен',
      text: [
        'Система пишет: «Ваш отклик принят. Ожидайте ответа 3–6 месяцев».',
        'Через 4 минуты приходит SMS: «Вы приглашены на собеседование. Принесите метлу и диплом. Метлу — свою».',
        'Место: двор ЖК «Полярный Уют». Время: сегодня, через 2 часа.',
      ],
      choices: [
        {
          id: 'janitor-go-interview',
          text: 'Идти на собеседование',
          nextSceneId: 'janitor-interview',
          effects: [{ stat: 'hunger', value: 5 }, { stat: 'mood', value: -3 }],
        },
        {
          id: 'janitor-skip',
          text: 'Проигнорировать. Junior с 10 годами — это ловушка',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'mood', value: 3 }, { stat: 'reputation', value: -2 }],
        },
      ],
    },
    {
      id: 'janitor-interview',
      chapterId: CHAPTER_ID,
      title: 'Собеседование дворника',
      text: [
        'Управляющая тётя Зина в ватнике смотрит резюме: «35 лет… Это почти 10 лет опыта, если считать каждый год за три».',
        'Практическое задание: подмести двор за 10 минут. Вы подметаете. Ветер с Восточной Европы сметает обратно.',
        '«Хорошо. Вы приняты на испытательный срок. Зарплата — 320 зубров, метла — ваша».',
      ],
      choices: [
        {
          id: 'janitor-accept',
          text: 'Принять. Наконец-то работа',
          nextSceneId: 'janitor-job',
          effects: [
            { stat: 'money', value: 50 },
            { stat: 'mood', value: 5 },
            { stat: 'health', value: -8 },
            { stat: 'reputation', value: 5 },
          ],
        },
        {
          id: 'janitor-decline',
          text: 'Отказаться. Вы ищете призвание, а не метлу',
          nextSceneId: 'employment-center',
          effects: [{ stat: 'mood', value: -5 }, { stat: 'reputation', value: 2 }],
        },
      ],
    },
    {
      id: 'janitor-job',
      chapterId: CHAPTER_ID,
      title: 'Первый рабочий день',
      text: [
        'Вы моете подъезд. Сосед говорит: «О, новый junior. Я тут живу 10 лет — может, возьмёте меня стажёром?»',
        'К вечеру вы устаёте, но в кармане впервые за месяцы зарплата. Мечта о тестировщике диванов не умерла — просто лежит.',
      ],
      choices: [
        {
          id: 'janitor-end',
          text: 'Завершить первый день главы',
          nextSceneId: 'chapter-end',
        },
      ],
    },
    {
      id: 'sofa-applied',
      chapterId: CHAPTER_ID,
      title: 'Отклик на диван',
      text: [
        'Автоответ «Мягкой Логики»: «Спасибо! Пройдите тестовое задание онлайн».',
        'Ссылка ведёт на страницу с единственной кнопкой: «Лечь». Таймер — 45 минут.',
        'Вы лежите на своём диване, профессионально фиксируя скрип пружины на 12-й минуте.',
      ],
      choices: [
        {
          id: 'sofa-submit',
          text: 'Отправить отчёт: «Баг воспроизводится стабильно»',
          nextSceneId: 'sofa-trial',
          effects: [
            { stat: 'mood', value: 8 },
            { stat: 'hunger', value: 10 },
          ],
        },
      ],
    },
    {
      id: 'sofa-trial',
      chapterId: CHAPTER_ID,
      title: 'Испытание диваном',
      text: [
        'Вас приглашают в офис. Там 40 диванов и 40 тестировщиков. Все лежат синхронно — как на митинге, только комфортнее.',
        'Руководитель шепчет: «Сегодня тестируем новую модель “Босс”. Ваша задача — пролежать 8 часов и не получить повышение».',
        'К вечеру спина отваливается, но предлагают контракт. 450 зубров и «медицинский бонус — пластырь».',
      ],
      choices: [
        {
          id: 'sofa-accept',
          text: 'Подписать контракт. Это работа мечты',
          nextSceneId: 'sofa-job',
          effects: [
            { stat: 'money', value: 80 },
            { stat: 'health', value: -10 },
            { stat: 'mood', value: 15 },
            { stat: 'reputation', value: 4 },
          ],
        },
        {
          id: 'sofa-decline',
          text: 'Отказаться. Спина — не баг, а фича',
          nextSceneId: 'employment-center',
          effects: [{ stat: 'mood', value: -3 }],
        },
      ],
    },
    {
      id: 'sofa-job',
      chapterId: CHAPTER_ID,
      title: 'Тестировщик диванов',
      text: [
        'Вы официально тестируете диваны. Коллеги завидуют. Карьерный рост: с дивана на диван побольше.',
        'Гусиноид пишет: «Горжусь. Наконец-то лежишь не просто так, а с KPI».',
      ],
      choices: [
        {
          id: 'sofa-end',
          text: 'Завершить первый день главы',
          nextSceneId: 'chapter-end',
        },
      ],
    },
    {
      id: 'crypto-applied',
      chapterId: CHAPTER_ID,
      title: 'Заявка шамана',
      text: [
        'Бот отвечает: «Ваш дух готов к собеседованию. Принесите: паспорт, кошелёк, кристалл (можно из “Ледяного Каратэ”)».',
        'Адрес: подвал ДК «Белый Уголь». Запах sage и дешёвого кофе.',
      ],
      choices: [
        {
          id: 'crypto-go',
          text: 'Идти на собеседование',
          nextSceneId: 'crypto-interview',
          effects: [{ stat: 'hunger', value: 5 }],
        },
        {
          id: 'crypto-chicken',
          text: 'Передумать. Подвалы — для кабачков, не карьеры',
          nextSceneId: 'morning-crossroads',
          effects: [{ stat: 'mood', value: -2 }, { stat: 'reputation', value: 4 }],
        },
      ],
    },
    {
      id: 'crypto-office',
      chapterId: CHAPTER_ID,
      title: 'Офис крипто-шаманов',
      text: [
        'Вы приходите по адресу из письма. Подвал. Свечи. Человек в балахоне с логотипом Bitcoin.',
        '«Добро пожаловать! Сегодня мы проводим ритуал “Повышение ликвидности”. Ваша роль — махать sage и кивать».',
        'Через час вам предлагают «долю в проекте» вместо зарплаты.',
      ],
      choices: [
        {
          id: 'crypto-join',
          text: 'Согласиться. Мистика — тоже опыт',
          nextSceneId: 'crypto-initiation',
          effects: [
            { stat: 'money', value: 20 },
            { stat: 'mood', value: -10 },
            { stat: 'reputation', value: -8 },
          ],
        },
        {
          id: 'crypto-run',
          text: 'Убежать. Вы не шаман, вы пингвин',
          nextSceneId: 'employment-center',
          effects: [
            { stat: 'mood', value: 5 },
            { stat: 'health', value: 3 },
          ],
        },
      ],
    },
    {
      id: 'crypto-interview',
      chapterId: CHAPTER_ID,
      title: 'Собеседование шамана',
      text: [
        'Вопрос 1: «Какой у вас знак зодиака и курс USDT?»',
        'Вопрос 2: «Готовы ли вы проводить ритуалы в нерабочее время за “перспективу”?»',
        'Вопрос 3: «Почему вы хотите быть крипто-шаманом?» — правильный ответ неизвестен, вы импровизируете.',
      ],
      choices: [
        {
          id: 'crypto-pass',
          text: 'Импровизировать про «вибрации блокчейна»',
          nextSceneId: 'crypto-initiation',
          effects: [
            { stat: 'mood', value: 3 },
            { stat: 'reputation', value: -5 },
          ],
        },
        {
          id: 'crypto-fail',
          text: 'Сказать правду: «Мне нужны деньги»',
          nextSceneId: 'crypto-rejected',
          effects: [{ stat: 'mood', value: -10 }],
        },
      ],
    },
    {
      id: 'crypto-rejected',
      chapterId: CHAPTER_ID,
      title: 'Отказ мистиков',
      text: [
        '«Вы слишком честны для нашей индустрии» — и вас выпроваживают в подъезд.',
        'На улице свежий воздух. И реклама курсов Excel. Выбираете реальность.',
      ],
      choices: [
        {
          id: 'crypto-reject-center',
          text: 'Пойти в Центр занятости',
          nextSceneId: 'employment-center',
        },
      ],
    },
    {
      id: 'crypto-initiation',
      chapterId: CHAPTER_ID,
      title: 'Посвящение',
      text: [
        'Вас посвящают в крипто-шаманы. Вручают сертификат на A4 и NFT сову с глазами Карлоса Кастанеды.',
        'Первая зарплата — 20 USDT и обещание «пампнуть вашу карьеру».',
        'Вы понимаете, что это абсурд. Но 20 USDT — это 20 USDT.',
      ],
      choices: [
        {
          id: 'crypto-end',
          text: 'Завершить первый день главы',
          nextSceneId: 'chapter-end',
          effects: [{ stat: 'money', value: 15 }],
        },
      ],
    },
    {
      id: 'morning-crossroads',
      chapterId: CHAPTER_ID,
      title: 'Середина утра',
      text: [
        'Утро в разгаре. Пингвиноид уже проверил почту, холодильник, сайт или друзей — или всё сразу.',
        'Впереди ещё варианты: откликнуться на вакансии, сходить в Центр занятости или дождаться ответов.',
        'Морозинск ждёт вашего решения.',
      ],
      choices: [
        {
          id: 'cross-job-site',
          text: 'Открыть «Работа.лед»',
          nextSceneId: 'job-site-home',
        },
        {
          id: 'cross-mail',
          text: 'Проверить почту ещё раз',
          nextSceneId: 'mail-inbox',
          effects: [{ stat: 'mood', value: -2 }],
        },
        {
          id: 'cross-center',
          text: 'Пойти в Центр занятости «Ледяной Путь»',
          nextSceneId: 'employment-center',
          effects: [{ stat: 'hunger', value: 5 }],
        },
        {
          id: 'cross-gusinoid',
          text: 'Позвонить Гусиноиду',
          nextSceneId: 'gusinoid-phone',
        },
      ],
    },
    {
      id: 'employment-center',
      chapterId: CHAPTER_ID,
      title: 'Центр занятости «Ледяной Путь»',
      text: [
        'Очередь из 31 человека. Терминал выдаёт талон Г-204. Экран пишет: «Ожидание: 2 часа 17 минут».',
        'На стене плакат: «Работа есть всегда. Не всегда — оплата».',
        'Специалист госпожа Снежинская зовёт вас раньше — «по вибрациям кристалла на столе».',
      ],
      choices: [
        {
          id: 'center-talk',
          text: 'Поговорить со Снежинской',
          nextSceneId: 'center-specialist',
        },
        {
          id: 'center-queue',
          text: 'Честно ждать в очереди',
          nextSceneId: 'center-waiting',
          effects: [{ stat: 'mood', value: -8 }, { stat: 'health', value: -3 }],
        },
      ],
    },
    {
      id: 'center-waiting',
      chapterId: CHAPTER_ID,
      title: 'Очередь',
      text: [
        'Два часа в очереди. Вы узнаёте жизненные истории семерых незнакомцев и одного голубя, залетевшего в окно.',
        'На лавке забыли банку энергетика «МорозБуст». Владелец, видимо, нашёл работу быстрее вас.',
        'Голубь получает талон В-001. Система справедлива. Наконец вызывают и вас.',
      ],
      choices: [
        {
          id: 'pick-energy',
          text: 'Поднять энергетик с лавки',
          nextSceneId: 'center-waiting',
          grantItems: [{ itemId: 'energy-drink', quantity: 1 }],
          hideIfHasItem: 'energy-drink',
          effects: [{ stat: 'mood', value: 3 }],
        },
        {
          id: 'waiting-talk',
          text: 'Подойти к специалисту',
          nextSceneId: 'center-specialist',
          effects: [{ stat: 'hunger', value: 10 }],
        },
      ],
    },
    {
      id: 'center-specialist',
      chapterId: CHAPTER_ID,
      title: 'Госпожа Снежинская',
      text: [
        '«Итак, Пингвиноид. Вижу, вы активно ищете. Это хорошо. Активность — половина пособия».',
        'Она предлагает три пути: курсы «Оператор чат-бота» (платно), направление на собеседование дворника (бесплатно) или «подождать лучших времён».',
        'Кристалл на столе мерцает. Возможно, это знак. Возможно — мигающая лампа.',
      ],
      choices: [
        {
          id: 'center-courses',
          text: 'Записаться на курсы чат-бота',
          nextSceneId: 'center-courses',
          effects: [
            { stat: 'money', value: -30 },
            { stat: 'reputation', value: 5 },
          ],
        },
        {
          id: 'center-janitor',
          text: 'Взять направление на дворника',
          nextSceneId: 'janitor-interview',
        },
        {
          id: 'center-wait',
          text: 'Подождать лучших времён',
          nextSceneId: 'center-hope',
          effects: [{ stat: 'mood', value: -5 }],
        },
      ],
    },
    {
      id: 'center-courses',
      chapterId: CHAPTER_ID,
      title: 'Курсы чат-бота',
      text: [
        'Три дня вы учитесь писать «Ваш запрос передан специалисту» 200 раз в час.',
        'Выпускной экзамен: убедить бота, что вы не бот. Вы проходите.',
        'Сертификат в рамке. Снежинская кивает: «Теперь вы квалифицированный ожидающий».',
      ],
      choices: [
        {
          id: 'courses-end',
          text: 'Завершить первый день главы',
          nextSceneId: 'chapter-end',
          effects: [{ stat: 'mood', value: 5 }],
        },
      ],
    },
    {
      id: 'center-hope',
      chapterId: CHAPTER_ID,
      title: 'Лучшие времена',
      text: [
        '«Хорошо. Вернётесь через месяц. Или когда кристалл загорится зелёным» — говорит Снежинская.',
        'Вы выходите на улицу. Морозинск не изменился. Но вы — чуть спокойнее. Или это голод.',
        'Глава подходит к концу. Завтра — новые вакансии, новые абсурды.',
      ],
      choices: [
        {
          id: 'hope-end',
          text: 'Завершить первый день главы',
          nextSceneId: 'chapter-end',
        },
      ],
    },
    {
      id: 'chapter-end',
      chapterId: CHAPTER_ID,
      title: 'Конец главы 1',
      text: [
        'Глава «Пингвиноид выходит на охоту за работой» завершена.',
        'Вы пережили почту, холодильник, «Работа.лед», Гусиноида и Центр занятости. Морозинск остаётся Морозинском — серым, честным и слегка мистическим.',
        'Пингвиноид где-то между метлой, диваном и крипто-sage. Но он не сдаётся. Пока что.',
        'Глава 2 скоро. Прогресс сохранён.',
      ],
      choices: [
        {
          id: 'restart-chapter',
          text: 'Начать главу заново',
          nextSceneId: 'wake-up',
        },
        {
          id: 'stay-end',
          text: 'Остаться здесь и посмотреть на статистику',
          nextSceneId: 'chapter-end',
        },
      ],
    },
  ],
}
