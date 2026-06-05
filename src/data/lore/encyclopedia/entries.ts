import type { EncyclopediaEntry } from '../../../types/lore'

export const encyclopediaEntries: EncyclopediaEntry[] = [
  {
    id: 'post-war-era',
    name: 'Эпоха После Войны',
    category: 'event',
    description:
      'Период, когда мир перешёл от тотальной войны двух сверхдержав к тотальной автоматизации.',
    history:
      'Война Комплекса и Мировой Корпорации закончилась не взрывом, а тишиной конвейеров. Победил порядок. Проиграли рабочие места. Остались мусорщики и аномалии.',
    factionRelations: [
      { factionId: 'complex', status: 'Объявили эпоху «Стабильности»' },
      { factionId: 'world-corporation', status: 'Ушли в подполье и бренды' },
      { factionId: 'garbage-collectors-union', status: 'Сформировались как ответ на пустоту' },
    ],
  },
  {
    id: 'great-automation',
    name: 'Великая Автоматизация',
    category: 'concept',
    description:
      'Процесс, при котором 99% профессий были заменены машинами, алгоритмами и «синергией».',
    history:
      'Началась как обещание свободного времени. Закончилась свободным временем без денег. Последний баг системы — мусор и мусорщики.',
    factionRelations: [
      { factionId: 'complex', status: 'Архитектор автоматизации' },
      { factionId: 'world-corporation', status: 'Продавала её как мечту' },
      { factionId: 'garbage-collectors-union', status: 'Живое исключение из правила' },
    ],
  },
  {
    id: 'last-job',
    name: 'Последняя Работа',
    category: 'concept',
    description: 'Мусорщик — единственная должность, которую мир официально ещё признаёт.',
    history:
      'Алгоритмы могут писать код, но не могут понять, почему в баке лежит разбитая надежда. Поэтому остались люди с тележками и совестью.',
    factionRelations: [
      { factionId: 'complex', status: 'Терпят как необходимый анахронизм' },
      { factionId: 'world-corporation', status: 'Пытались заменить роботом — робот уволился' },
      { factionId: 'garbage-collectors-union', status: 'Священный долг и гордость' },
    ],
  },
  {
    id: 'pinguinoid',
    name: 'Пингвиноид',
    category: 'character',
    description:
      'Искусственно созданный гуманоидный пингвин. Влияет на реальность, выращивает батат, заводит друзей.',
    history:
      'Создан Мировой Корпорацией, потерян Комплексом, принят Союзом Мусорщиков. Живёт в Грустнограде и ищет смысл между баками и бататом.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Цель контроля' },
      { factionId: 'complex', status: 'Аномалия для стабилизации' },
      { factionId: 'garbage-collectors-union', status: 'Друг и союзник' },
    ],
  },
  {
    id: 'gusinoid',
    name: 'Гусиноид',
    category: 'character',
    description:
      'Лучший друг Пингвиноида. Член Союза Мусорщиков. Информатор. Даёт пельмени и правду.',
    history:
      'Гусиноид работает мусорщиком в секторе «Бак-7». Он первым сказал Пингвиноиду, что мир сломан не случайно. Кодовое имя в Ордене: «Пельмень-7».',
    factionRelations: [
      { factionId: 'garbage-collectors-union', status: 'Активный член и агитатор' },
      { factionId: 'complex', status: 'Вне поля зрения — слишком обычный' },
      { factionId: 'world-corporation', status: 'Подозревают в связях с аномалиями' },
    ],
  },
  {
    id: 'complex-faction',
    name: 'Комплекс',
    category: 'faction',
    description: 'Технологическая держава. Поддерживает порядок через контроль и протоколы.',
    history:
      'Победитель войны. Строитель камер, регламентов и «рекомендуемого поведения». Боится Пингвиноида, потому что он не вписывается в таблицу.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Вражда / холодное перемирие' },
      { factionId: 'garbage-collectors-union', status: 'Надзор и раздражение' },
    ],
  },
  {
    id: 'world-corporation-faction',
    name: 'Мировая Корпорация',
    category: 'faction',
    description: 'Конгломерат экспериментов, рекламы и контроля. Создатель Пингвиноида.',
    history:
      'Проиграла войну открыто, выиграла в маркетинге. HR-вампиры, крипто-шаманы и мультяшки — её инструменты в поствоенном мире.',
    factionRelations: [
      { factionId: 'complex', status: 'Соперничество за контроль' },
      { factionId: 'garbage-collectors-union', status: 'Презрение' },
    ],
  },
  {
    id: 'garbage-union-faction',
    name: 'Союз Мусорщиков',
    category: 'faction',
    description: 'Последние рабочие мира. Братство баков и тележек.',
    history:
      'Объединились, когда поняли: их не заменят, потому что мусор — единственное честное в экономике.',
    factionRelations: [
      { factionId: 'complex', status: 'Недоверие' },
      { factionId: 'world-corporation', status: 'Враждебность' },
    ],
  },
  {
    id: 'grustnograd',
    name: 'Грустноград',
    category: 'place',
    description:
      'Город-сектор, где живёт Пингвиноид. Панельки, метро, последняя зарплата в кафе и мистика в подвалах.',
    history:
      'Построен Комплексом как «модель стабильного сектора». Мировая Корпорация внедрила рекламных персонажей. Союз Мусорщиков держит район на плаву.',
    factionRelations: [
      { factionId: 'complex', status: 'Административный контроль' },
      { factionId: 'world-corporation', status: 'Поле экспериментов' },
      { factionId: 'garbage-collectors-union', status: 'Реальная власть у баков' },
    ],
  },
  {
    id: 'batat',
    name: 'Батат',
    category: 'concept',
    description:
      'Корнеплод, который Пингвиноид выращивает на подоконнике. Символ упрямой жизни в мёртвом мире.',
    history:
      'Единственный урожай, который не отменили алгоритмы. Гусиноид говорит: «Батат — это моральный якорь». МК пыталась запатентовать — не вышло.',
    factionRelations: [
      { factionId: 'garbage-collectors-union', status: 'Уважение. «Растёт без протокола»' },
      { factionId: 'complex', status: 'В реестре как «нестандартная культура»' },
      { factionId: 'world-corporation', status: 'Хотят монополию на семена' },
    ],
  },
  {
    id: 'reality-influence',
    name: 'Влияние на реальность',
    category: 'concept',
    description:
      'Способность Пингвиноида менять мир силой намерения — чаще всего случайно и комично.',
    history:
      'Зафиксировано 47 инцидентов. Один раз лифт заработал на 4 минуты. Комплекс классифицирует как «уровень угрозы: дружелюбный».',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Изучают. Хотят воспроизвести' },
      { factionId: 'complex', status: 'Боятся. Хотят подавить' },
      { factionId: 'garbage-collectors-union', status: 'Гордятся. «Наш парень ломает мир»' },
    ],
  },
  {
    id: 'cartoon-inhabitants',
    name: 'Персонажи мультфильмов',
    category: 'world',
    description:
      'Жители мира, застрявшие в старых сценариях. Ходят в треугольных домах и решают проблемы за 22 минуты.',
    history:
      'Появились после того, как Мировая Корпорация смешала развлечение и реальность. Комплекс не может их удалить — слишком много детских воспоминаний у населения.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Создатель и владелец прав' },
      { factionId: 'complex', status: 'Толерантность по необходимости' },
      { factionId: 'garbage-collectors-union', status: 'Соседи. Иногда мешают вывозить' },
    ],
  },
  {
    id: 'ad-characters',
    name: 'Персонажи рекламы',
    category: 'world',
    description:
      'Существа из билбордов, ожившие после войны. Повторяют слоганы и предлагают скидки на смысл жизни.',
    history:
      'Дети Мировой Корпорации. Живут между миром и витриной. Пингвиноид однажды купил у них «надежду» — она оказалась просроченной.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Прямое подчинение' },
      { factionId: 'complex', status: 'Регулируют громкость' },
      { factionId: 'garbage-collectors-union', status: 'Собирают их листовки' },
    ],
  },
  {
    id: 'artificial-beings',
    name: 'Искусственно созданные существа',
    category: 'world',
    description:
      'Новая норма населения. Собраны в лабораториях, выпущены с инструкцией и багами.',
    history:
      'После войны производство людей сменилось производством «оптимизированных граждан». Пингвиноид — самый известный сбой сборки.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Производитель' },
      { factionId: 'complex', status: 'Классификатор и надзиратель' },
      { factionId: 'garbage-collectors-union', status: 'Принимают всех у бака' },
    ],
  },
  {
    id: 'energy-vampires',
    name: 'Энергетические вампиры',
    category: 'concept',
    description:
      'Существа, питающиеся мотивацией. Маскируются под HR, коучей и «менторов по синергии».',
    history:
      'Продукт Мировой Корпорации эпохи «оптимизации человеческого капитала». Алина HR — известный экземпляр. Орден Опоздавших ведёт на них охоту.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Создатель и покровитель' },
      { factionId: 'complex', status: 'Официально отрицают' },
      { factionId: 'garbage-collectors-union', status: 'Ненавидят. «Высасывают даже у баков»' },
    ],
  },
  {
    id: 'order-late-interview',
    name: 'Орден Опоздавших На Собеседование',
    category: 'concept',
    description:
      'Тайная организация. Считает, что опоздание — способ увидеть правду за улыбками HR.',
    history:
      'Основан в подвале кинотеатра «Премьера» после серии массовых отказов. Пингвиноид — потенциальный агент.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Враг. Разоблачают вампиров' },
      { factionId: 'complex', status: 'Незарегистрированная структура' },
      { factionId: 'garbage-collectors-union', status: 'Симпатия. «Тоже опоздают, но работают»' },
    ],
  },
  {
    id: 'complex-mk-war',
    name: 'Война Комплекса и МК',
    category: 'event',
    description:
      'Великая война двух сверхдержав за право контролировать будущее человечества.',
    history:
      'Длилась 12 лет. Закончилась, когда обе стороны поняли: проще автоматизировать людей, чем убивать. Победил Комплекс. МК ушла в тень.',
    factionRelations: [
      { factionId: 'complex', status: 'Победитель' },
      { factionId: 'world-corporation', status: 'Проигравший на поле боя' },
      { factionId: 'garbage-collectors-union', status: 'Не участвовали — выживали' },
    ],
  },
  {
    id: 'employment-center',
    name: 'Центр занятости «Ледяной Путь»',
    category: 'place',
    description:
      'Реликвия эпохи, когда работ было много. Сегодня — театр очередей и кристаллов.',
    history:
      'Создан Комплексом для «иллюзии выбора». МК использует подвал для энерговампиров. Мусорщики обходят стороной.',
    factionRelations: [
      { factionId: 'complex', status: 'Официальный оператор' },
      { factionId: 'world-corporation', status: 'Тайный подвал' },
      { factionId: 'garbage-collectors-union', status: 'Ирония. «Там не работают»' },
    ],
  },
  {
    id: 'rabota-led',
    name: 'Сайт «Работа.лед»',
    category: 'place',
    description:
      'Цифровая витрина последних вакансий. 33 позиции. Одна настоящая — мусорщик.',
    history:
      'Запущен МК как «надежда для безработных». Алгоритм скрывает вакансию мусорщика — она находится только через Союз.',
    factionRelations: [
      { factionId: 'world-corporation', status: 'Владелец платформы' },
      { factionId: 'complex', status: 'Модерация контента' },
      { factionId: 'garbage-collectors-union', status: 'Знают обходной путь' },
    ],
  },
]
