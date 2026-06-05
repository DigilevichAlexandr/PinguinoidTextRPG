import type { FarmDisaster } from '../../types/farm'

export const FARM_DISASTERS: FarmDisaster[] = [
  {
    id: 'drought',
    name: 'Засуха',
    description: 'Вода испарилась быстрее обычного. Все грядки теряют влагу.',
  },
  {
    id: 'pests',
    name: 'Вредители',
    description: 'Мелкие твари грызут бататы. Рост замедляется.',
  },
  {
    id: 'hail',
    name: 'Град',
    description: 'Град бьёт по грядкам. Часть урожая погибает.',
  },
  {
    id: 'market-crash',
    name: 'Обвал спроса',
    description: 'МК объявила «батат не в тренде». Цены падают.',
  },
  {
    id: 'thief',
    name: 'Вор корнеплодов',
    description: 'Кто-то украл часть запасов со склада.',
  },
  {
    id: 'cartoon-invasion',
    name: 'Мультяшное вторжение',
    description: 'Пиксельные существа путают работников. Хаос на ферме.',
  },
  {
    id: 'batat-fever',
    name: 'Бататная лихорадка',
    description: 'Город сошёл с ума по бататам! Спрос взлетает.',
    isPositive: true,
  },
  {
    id: 'fertilizer-rain',
    name: 'Дождь из удобрений',
    description: 'Странный, но полезный дождь. Бататы растут быстрее.',
    isPositive: true,
  },
]

export const DISASTERS_BY_ID = Object.fromEntries(
  FARM_DISASTERS.map((d) => [d.id, d]),
) as Record<string, FarmDisaster>
