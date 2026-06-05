import type { Location } from '../../types/world'

export const locations: Location[] = [
  {
    id: 'apartment',
    name: 'Квартира Пингвиноида',
    description:
      'Квартира Пингвиноида в секторе Грустноград. Батат на подоконнике. Комплекс видит камеру. МК — метрики. Союз Мусорщиков — записки под дверью.',
    connections: ['metro', 'doshirachny'],
    npcIds: ['neighbor-barmaley'],
    events: [
      {
        id: 'apt-morning-alarm',
        title: 'Будильник',
        text: [
          'Телефон орёт «Гимн Грустнограда». Вы нажимаете «отложить» трижды — это уже утренний ритуал.',
          'За окном серый двор и сосед, вешающий бельё при минус пяти. Город не спит — он просто не высыпается.',
        ],
        timeOfDay: ['morning'],
        effects: [{ stat: 'mood', value: -3 }],
        weight: 3,
      },
      {
        id: 'apt-day-delivery',
        title: 'Курьер',
        text: [
          'Курьер приносит посылку: «Вам резюме вернули. С пометкой “переосмыслить”».',
          'Внутри — ваше же резюме и стикер: «Попробуйте ещё раз, но с чувством».',
        ],
        timeOfDay: ['day'],
        effects: [{ stat: 'mood', value: -5 }, { stat: 'reputation', value: 2 }],
        weight: 2,
      },
      {
        id: 'apt-night-noise',
        title: 'Ночной ремонт',
        text: [
          'Сосед Бармалей сверлит потолок в 2:14. «Это не шум — это саундтрек безработицы!» — кричит он.',
          'Вы не спите. Зато морально готовы к любому собеседованию в 8 утра.',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'health', value: -5 }, { stat: 'mood', value: -8 }],
        weight: 3,
      },
      {
        id: 'apt-generic-tea',
        title: 'Чай и размышления',
        text: 'Вы завариваете чай. Он слабый, как мотивация, но согревает.',
        effects: [{ stat: 'mood', value: 2 }, { stat: 'hunger', value: 5 }],
        weight: 2,
      },
    ],
  },
  {
    id: 'employment-center',
    name: 'Центр занятости',
    description:
      '«Ледяной Путь» — храм очередей и кристаллов на столах. Плакаты обещают работу. Очередь обещает терпение.',
    connections: ['metro', 'unemployed-park'],
    npcIds: ['snezhinskaya'],
    events: [
      {
        id: 'ec-morning-queue',
        title: 'Утренняя очередь',
        text: [
          'Утром очередь короче — всего 18 человек. Кто-то уже получил талон и уснул на лавке.',
          'Терминал пишет: «Ваша позиция: надежда».',
        ],
        timeOfDay: ['morning'],
        effects: [{ stat: 'mood', value: -4 }],
        weight: 3,
      },
      {
        id: 'ec-day-course',
        title: 'Курсы переквалификации',
        text: [
          'Сегодня бесплатный семинар: «Как улыбаться на собеседовании, когда внутри пустота».',
          'Вы записываетесь. Сертификат будет. Работы — пока нет.',
        ],
        timeOfDay: ['day'],
        effects: [{ stat: 'reputation', value: 4 }, { stat: 'money', value: -10 }],
        weight: 2,
      },
      {
        id: 'ec-evening-closed',
        title: 'Закрыто',
        text: [
          'Центр занятости закрывается. На двери записка: «Завтра снова приходите. Мы тоже».',
          'Вы стоите у входа и чувствуете странное родство с дверью.',
        ],
        timeOfDay: ['evening', 'night'],
        effects: [{ stat: 'mood', value: -3 }],
        weight: 4,
      },
      {
        id: 'ec-vampire-hint',
        title: 'Свет в подвале',
        text: [
          'Вечером из-под двери Центра занятости — свет. И смех. Слишком вежливый для безработицы.',
          'На ступенях — листовка: «Орден Опоздавших На Собеседование». Адрес стёрт. Но вопросы остались.',
          'После каждого визита сюда вы чувствуете, будто из вас что-то вытащили. Не деньги. Что-то важнее.',
        ],
        timeOfDay: ['evening', 'night'],
        effects: [{ stat: 'mood', value: -8 }],
        weight: 2,
      },
      {
        id: 'ec-generic-poster',
        title: 'Плакат',
        text: 'Плакат «Мечтай по-крупному» кто-то дописал: «А работай за копейки».',
        effects: [{ stat: 'mood', value: -2 }],
        weight: 1,
      },
    ],
  },
  {
    id: 'doshirachny',
    name: 'Магазин «Доширачный Рай»',
    description:
      'Круглосуточный магазин у дома. Полки ломятся от лапши, пельменей и скидок на «еду быстрого разочарования».',
    connections: ['apartment', 'metro', 'last-salary-cafe'],
    npcIds: ['tolya-seller'],
    events: [
      {
        id: 'dr-day-sale',
        title: 'Акция',
        text: [
          'Толик орёт: «Акция! Три доширака по цене двух разочарований!»',
          'Вы покупаете пельмени. Голод отступает, кошелёк — тоже.',
        ],
        timeOfDay: ['day', 'evening'],
        effects: [{ stat: 'money', value: -12 }, { stat: 'hunger', value: -15 }, { stat: 'mood', value: 5 }],
        grantItems: [{ itemId: 'pelmeni-pack', quantity: 1 }],
        weight: 3,
      },
      {
        id: 'dr-night-customers',
        title: 'Ночные покупатели',
        text: [
          'Ночью в «Рае» только программисты и пингвины. Все выбирают лапшу «После дедлайна».',
          'Толик говорит: «Ночью еда вкуснее. Днём — дешевле. Выбирайте страдание».',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'mood', value: 3 }],
        weight: 3,
      },
      {
        id: 'dr-morning-empty',
        title: 'Утренняя полка',
        text: 'Утром полка с йогуртами пуста. Остались только лапши и надежда в упаковке 400 г.',
        timeOfDay: ['morning'],
        effects: [{ stat: 'hunger', value: 5 }],
        weight: 2,
      },
      {
        id: 'dr-generic-smell',
        title: 'Запах лапши',
        text: 'От магазина пахнет куриным бульоном и молодостью, которой у вас не было.',
        effects: [{ stat: 'mood', value: 1 }],
        weight: 1,
      },
    ],
  },
  {
    id: 'unemployed-park',
    name: 'Парк Безработных',
    description:
      'Сквер с лавочками, голубями и памятником «Трудовому договору». Всегда кто-то «между проектами».',
    connections: ['employment-center', 'abandoned-bc'],
    npcIds: ['vityok-unemployed'],
    events: [
      {
        id: 'park-day-fair',
        title: 'Ярмарка вакансий',
        text: [
          'В парке ярмарка: «День открытых HR». Стенды с вакансиями, бесплатный кофе и очередь в 40 человек.',
          'Вы берёте листовку. Там QR-код на «синергию».',
        ],
        timeOfDay: ['day'],
        effects: [{ stat: 'mood', value: -3 }, { stat: 'reputation', value: 2 }],
        weight: 3,
      },
      {
        id: 'park-morning-jogger',
        title: 'Бегун',
        text: [
          'Мимо пробегает человек в костюме. Кричит: «Я опоздал на работу мечты!»',
          'Вы завидуете. Хотя бы у кого-то есть куда опаздывать.',
        ],
        timeOfDay: ['morning'],
        effects: [{ stat: 'mood', value: -5 }],
        weight: 2,
      },
      {
        id: 'park-evening-guitar',
        title: 'Гитарист',
        text: [
          'Вечером кто-то играет «Кукушку» на гитаре. Голуби слушают внимательнее, чем HR.',
          'Вы кидаете 3 зубра в фуражку. Артист кивает с пониманием.',
        ],
        timeOfDay: ['evening'],
        effects: [{ stat: 'money', value: -3 }, { stat: 'mood', value: 8 }],
        weight: 3,
      },
      {
        id: 'park-generic-pigeon',
        title: 'Голубь',
        text: 'Голубь смотрит на вас, как на равного. Это неожиданно приятно.',
        effects: [{ stat: 'mood', value: 3 }],
        weight: 1,
      },
      {
        id: 'park-hr-golem',
        title: 'Голем HR-отказов',
        text: [
          'Из кустов выходит Голем HR-отказов — существо из мятой бумаги и отказов.',
          'Он блокирует дорогу. Убить нельзя. Можно только убедить, запутать или опингвинить.',
        ],
        timeOfDay: ['evening', 'night'],
        startCombat: 'hr-golem',
        weight: 2,
      },
      {
        id: 'park-zyuzya',
        title: 'Овечка на лавочке',
        text: [
          'На лавочке сидит плюшевая овечка Зюзя — живая, мягкая и совершенно не вписывающаяся в Грустноград.',
          'Она блеет и смотрит на вас так, будто знает вас сто лет.',
        ],
        effects: [{ stat: 'mood', value: 6 }],
        meetCharacters: ['sheep-zyuzya'],
        weight: 2,
      },
    ],
  },
  {
    id: 'abandoned-bc',
    name: 'Заброшенный бизнес-центр',
    description:
      '«Айсберг Плаза» — 17 этажей пустых офисов, мёртвых принтеров и живых амбиций охранника.',
    connections: ['unemployed-park', 'it-district'],
    npcIds: ['guard-petya'],
    events: [
      {
        id: 'bc-night-ghost',
        title: 'Ночной офис',
        text: [
          'Ночью в бизнес-центре мигает свет на 14 этаже. Пётр шепчет: «Там кто-то пишет отчёт. Уже третий год».',
          'Вам становится не по себе. И немного завидно — хотя бы кто-то занят.',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'mood', value: -6 }, { stat: 'health', value: -3 }],
        weight: 4,
      },
      {
        id: 'bc-day-tour',
        title: 'Экскурсия',
        text: [
          'Днём школьников водят на экскурсию «Как не надо строить карьеру».',
          'Гид показывает на пустой open space: «Здесь сидели мечтатели. Теперь — пыль».',
        ],
        timeOfDay: ['day'],
        effects: [{ stat: 'mood', value: -4 }],
        weight: 2,
      },
      {
        id: 'bc-evening-startup',
        title: 'Питч стартапа',
        text: [
          'Вечером в подвале питчат стартап «Uber для метёл». Пётр пускает за 5 зубров.',
          'Вы слушаете и понимаете: ваше резюме звучит здравее.',
        ],
        timeOfDay: ['evening'],
        effects: [{ stat: 'money', value: -5 }, { stat: 'reputation', value: 3 }],
        weight: 3,
      },
      {
        id: 'bc-generic-echo',
        title: 'Эхо',
        text: 'Ваш шаг отдаётся эхом в пустом холле. Город слышит каждого безработного.',
        effects: [{ stat: 'mood', value: -1 }],
        weight: 1,
      },
    ],
  },
  {
    id: 'last-salary-cafe',
    name: 'Кафе «Последняя Зарплата»',
    description:
      'Уютное кафе для тех, кто помнит вкус зарплаты. Кофе крепкий, десерты сладкие, разговоры — тихие.',
    connections: ['doshirachny', 'metro'],
    npcIds: ['barista-lara'],
    events: [
      {
        id: 'cafe-morning-breakfast',
        title: 'Завтрак',
        text: [
          'Утром кафе полно офисных работников. Все смотрят в ноутбуки и не замечают счастья.',
          'Лара наливает вам кофе «Аванс» за 7 зубров. Горький, но бодрит.',
        ],
        timeOfDay: ['morning'],
        effects: [{ stat: 'money', value: -7 }, { stat: 'mood', value: 6 }, { stat: 'hunger', value: -10 }],
        weight: 3,
      },
      {
        id: 'cafe-day-networking',
        title: 'Нетворкинг',
        text: [
          'Днём тут «нетворкинг для ищущих». Все обмениваются визитками, которые никто не читает.',
          'Вы получаете визитку «Кирилл, Senior». Может, пригодится.',
        ],
        timeOfDay: ['day'],
        effects: [{ stat: 'reputation', value: 4 }, { stat: 'mood', value: 2 }],
        weight: 2,
      },
      {
        id: 'cafe-night-closed',
        title: 'Закрыто',
        text: [
          'Ночью кафе закрыто. В витрине горит одна лампочка — как последняя зарплата в памяти.',
          'Вы смотрите и идёте дальше.',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'mood', value: -2 }],
        weight: 4,
      },
      {
        id: 'cafe-generic-smell',
        title: 'Аромат кофе',
        text: 'Из кафе пахнет кофе и чужими успехами. Вы вдыхаете и идёте дальше.',
        effects: [{ stat: 'mood', value: 2 }],
        weight: 1,
      },
    ],
  },
  {
    id: 'metro',
    name: 'Метро',
    description:
      'Станция «Грустная» — узел Грустнограда. Поезда ходят с опозданием, как карьера, но хотя бы ходят.',
    connections: [
      'apartment',
      'employment-center',
      'doshirachny',
      'last-salary-cafe',
      'it-district',
    ],
    npcIds: ['controller-zinaida'],
    events: [
      {
        id: 'metro-morning-crowd',
        title: 'Утренняя давка',
        text: [
          'Утром в метро давка. Все едут на работу. Вы — на поиски работы. Разница тонкая.',
          'Зинаида пропускает без комментариев. Это уже поддержка.',
        ],
        timeOfDay: ['morning'],
        effects: [{ stat: 'health', value: -3 }, { stat: 'mood', value: -2 }],
        weight: 3,
      },
      {
        id: 'metro-day-musician',
        title: 'Музыкант',
        text: [
          'В вагоне играет аккордеон. Мелодия грустная, но честная.',
          'Вы даёте 2 зубра. Музыка — единственная работа, которую здесь ценят сразу.',
        ],
        timeOfDay: ['day', 'evening'],
        effects: [{ stat: 'money', value: -2 }, { stat: 'mood', value: 5 }],
        weight: 2,
      },
      {
        id: 'metro-night-cleaning',
        title: 'Ночная уборка',
        text: [
          'Ночью метро моют. Рабочие поют. Вы смотрите и думаете: «Хотя бы у них смена заканчивается».',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'mood', value: 3 }],
        weight: 3,
      },
      {
        id: 'metro-generic-delay',
        title: 'Опоздание',
        text: 'Объявление: «Поезд задерживается. Как и ваше будущее». Шутка от диспетчера. Наверное.',
        effects: [{ stat: 'mood', value: -2 }],
        weight: 1,
      },
      {
        id: 'metro-vampire-thug',
        title: 'Энерговампир у турникета',
        text: [
          'У турникета стоит Энерговампир в спортивном костюме. «Дай мотивацию, брат».',
          'Драться бессмысленно. Нужно что-то страннее.',
        ],
        timeOfDay: ['night'],
        startCombat: 'energy-thug',
        weight: 2,
      },
    ],
  },
  {
    id: 'it-district',
    name: 'Район элитных айтишников',
    description:
      'ЖК «Код и Котлета», коворкинги, доставка суши 24/7. Здесь Wi-Fi быстрый, а зарплаты — ещё быстрее.',
    connections: ['metro', 'abandoned-bc'],
    npcIds: ['kirill-it'],
    events: [
      {
        id: 'it-day-meetup',
        title: 'Митап',
        text: [
          'Днём митап «Как стать Senior за неделю». Спикер — 22 года, костюм — 80 зубров.',
          'Вы слушаете и записываете одно слово: «нейросеть». Больше ничего не поняли.',
        ],
        timeOfDay: ['day'],
        effects: [{ stat: 'mood', value: -4 }, { stat: 'reputation', value: 3 }],
        weight: 3,
      },
      {
        id: 'it-scientist',
        title: 'Учёный у коворкинга',
        text: [
          'У входа в коворкинг стоит Учёный с прибором, сканирующим прохожих.',
          '«Интересно... в вашем биополе отражаются остатки технологий МК», — бормочет он, не глядя на вас.',
        ],
        effects: [{ stat: 'reputation', value: 2 }],
        meetCharacters: ['scientist-male'],
        weight: 2,
      },
      {
        id: 'it-evening-overwork',
        title: 'Переработка',
        text: [
          'Вечером из окон светят мониторы. Кто-то пишет код в 21:00. Кирилл машет: «Дедлайн, бро».',
          'Вы рады, что сегодня дедлайна нет. Потому что нет работы.',
        ],
        timeOfDay: ['evening'],
        effects: [{ stat: 'mood', value: 2 }],
        weight: 2,
      },
      {
        id: 'it-night-hackathon',
        title: 'Хакатон',
        text: [
          'Ночью хакатон в коворкинге. Приз — стажировка без оплаты.',
          'Вас не пускают: «Только с MacBook». Дискриминация по железу.',
        ],
        timeOfDay: ['night'],
        effects: [{ stat: 'mood', value: -5 }, { stat: 'reputation', value: 1 }],
        weight: 4,
      },
      {
        id: 'it-generic-wifi',
        title: 'Быстрый Wi-Fi',
        text: 'На лавке ловит бесплатный Wi-Fi. Вы проверяете почту. Там снова отказ.',
        effects: [{ stat: 'mood', value: -3 }],
        weight: 1,
      },
    ],
  },
]

export const locationsById: Record<string, Location> = Object.fromEntries(
  locations.map((loc) => [loc.id, loc]),
)
