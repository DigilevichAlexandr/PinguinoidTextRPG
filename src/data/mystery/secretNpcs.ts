import type { SecretNpc } from '../../types/mystery'

export const secretNpcs: SecretNpc[] = [
  {
    id: 'agent-opozdavshy',
    name: 'Агент «Опоздавший»',
    codename: 'Пятнадцать-Четыре',
    description:
      'Член Ордена. Всегда приходит на встречи на 20 минут позже — намеренно. Говорит, что так видит «щели в реальности».',
    greeting:
      '«Вы опоздали на жизнь на 14 месяцев. Это квалификация. Мы вас ждали. Точнее — мы знали, что вы придёте, когда перестанете верить в HR».',
    locationId: 'order-hideout',
  },
  {
    id: 'sister-zaderzhka',
    name: 'Сестра Задержка',
    codename: 'Лифт-Не-Работает',
    description:
      'Хранительница архива Ордена. Знает каждого, кого «списали с собеседования» в никуда.',
    greeting:
      '«Мотивацию не убивают. Её высасывают. Медленно. Как пособие по безработице — по капле».',
    locationId: 'order-hideout',
  },
  {
    id: 'informant-gusinoid',
    name: 'Гусиноид (информатор)',
    codename: 'Пельмень-7',
    description:
      'Ваш друг оказался в сети Ордена. Пельмени — не просто еда. Это кодовое слово.',
    greeting:
      '«Пингвиноид… слушай. Алина HR — не человек. Точнее, человек, но с дыркой вместо души. Она пьёт чужие “завтра начну”».',
    locationId: 'last-salary-cafe',
  },
  {
    id: 'vampire-alina',
    name: 'Алина HR',
    codename: 'Синергия-Ноль',
    description:
      'Энергетический вампир. Маскируется под рекрутера. Питается мотивацией кандидатов. Карьерой управляет — как пультом.',
    greeting:
      '«Пингвиноид. Вы снова здесь. Сколько мотивации у вас осталось? Давайте… измерим».',
    locationId: 'hr-basement',
  },
]

export const secretNpcsById = Object.fromEntries(secretNpcs.map((n) => [n.id, n]))
