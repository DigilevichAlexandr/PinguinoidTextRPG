import type { FarmUpgrade } from '../../types/farm'

export const FARM_UPGRADES: FarmUpgrade[] = [
  {
    id: 'expansion',
    name: 'Расширение грядок',
    description: '+2 грядки для бататов',
    cost: 45,
    maxLevel: 6,
  },
  {
    id: 'sprinkler',
    name: 'Спринклер',
    description: 'Автополив +15 каждую ночь',
    cost: 70,
    maxLevel: 3,
  },
  {
    id: 'warehouse',
    name: 'Склад',
    description: '+5% к цене продажи за уровень',
    cost: 90,
    maxLevel: 3,
  },
  {
    id: 'market-stall',
    name: 'Торговая лавка',
    description: 'Спрос колеблется мягче, +3% к спросу',
    cost: 85,
    maxLevel: 2,
  },
  {
    id: 'greenhouse',
    name: 'Теплица',
    description: '+5% роста бататов за уровень',
    cost: 110,
    maxLevel: 3,
  },
  {
    id: 'worker-house',
    name: 'Домик работников',
    description: '−2 зубра к зарплате каждого работника',
    cost: 60,
    maxLevel: 2,
  },
]

export const UPGRADES_BY_ID = Object.fromEntries(
  FARM_UPGRADES.map((u) => [u.id, u]),
) as Record<string, FarmUpgrade>
