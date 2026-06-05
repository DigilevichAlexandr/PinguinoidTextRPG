import type { ItemDefinition } from '../../types/item'

export const items: ItemDefinition[] = [
  {
    id: 'cracked-phone',
    name: 'Телефон с трещиной',
    description:
      'Смартфон «Ледяной» 2019 года. Экран треснул после падения с велосипеда — велосипеда у вас нет, трещина есть. Звонки проходят, экран — абстрактное искусство.',
    type: 'device',
    cost: 15,
    useEffects: [
      { stat: 'mood', value: 5 },
      { stat: 'reputation', value: -2 },
    ],
    consumable: false,
    usable: true,
  },
  {
    id: 'resume',
    name: 'Резюме',
    description:
      'Три страницы честности: «опыт — жизнь», «навыки — выживание», «желаемая зарплата — любая». Распечатано на бумаге из «Белмарта», пахнет надеждой и тонером.',
    type: 'document',
    cost: 0,
    useEffects: [
      { stat: 'reputation', value: 8 },
      { stat: 'mood', value: -3 },
    ],
    consumable: false,
    usable: true,
  },
  {
    id: 'pelmeni-pack',
    name: 'Пачка пельменей',
    description:
      '«Полярные» пельмени, 400 г. Срок годности — «ещё терпит». Гусиноид говорил: «Это не еда, это акт веры».',
    type: 'consumable',
    cost: 12,
    useEffects: [
      { stat: 'hunger', value: -25 },
      { stat: 'mood', value: 8 },
      { stat: 'health', value: 2 },
    ],
    consumable: true,
    usable: true,
  },
  {
    id: 'energy-drink',
    name: 'Энергетик «МорозБуст»',
    description:
      'Железная банка с обещанием «бодрости до пенсии». Состав: таурин, кофеин и надежда. На вкус как понедельник.',
    type: 'consumable',
    cost: 8,
    useEffects: [
      { stat: 'mood', value: 15 },
      { stat: 'health', value: -5 },
      { stat: 'hunger', value: 5 },
    ],
    consumable: true,
    usable: true,
  },
]

export const itemsById: Record<string, ItemDefinition> = Object.fromEntries(
  items.map((item) => [item.id, item]),
)

export function getItem(id: string): ItemDefinition | undefined {
  return itemsById[id]
}
