import type { FarmWorker, FarmWorkerType } from '../../types/farm'

export const FIXED_WORKERS: Omit<FarmWorker, 'id'>[] = [
  {
    name: 'Овечка Зюзя',
    type: 'zyuzya',
    salary: 8,
    plantSkill: 1,
    waterSkill: 4,
    harvestSkill: 2,
    description: 'Блеет и поливает. Бататы растут спокойнее.',
  },
  {
    name: 'Пацаваца',
    type: 'patsavatsa',
    salary: 15,
    plantSkill: 3,
    waterSkill: 1,
    harvestSkill: 4,
    description: 'Хаотичный, но эффективный. Иногда удваивает урожай.',
  },
  {
    name: 'Пингвиноидиха',
    type: 'pinguinoidikha',
    salary: 12,
    plantSkill: 4,
    waterSkill: 3,
    harvestSkill: 3,
    description: 'Идеальная садовница. Сажает ровно и без драмы.',
  },
]

const RANDOM_WORKER_NAMES = [
  'Бататов Игорь',
  'Грядка Петровна',
  'Поливайка 3000',
  'Стажёр Корнеплод',
  'Дядя Удобрение',
  'Тётя Росток',
  'Колхозный NFT',
  'Сельхоз-дрон «Кря»',
]

export function createFixedWorker(type: FarmWorkerType): FarmWorker | null {
  const template = FIXED_WORKERS.find((w) => w.type === type)
  if (!template) return null
  return {
    ...template,
    id: `worker-${type}-${Date.now()}`,
  }
}

export function createRandomWorker(): FarmWorker {
  const name = RANDOM_WORKER_NAMES[Math.floor(Math.random() * RANDOM_WORKER_NAMES.length)]!
  const plant = 1 + Math.floor(Math.random() * 4)
  const water = 1 + Math.floor(Math.random() * 4)
  const harvest = 1 + Math.floor(Math.random() * 4)
  return {
    id: `worker-rnd-${Date.now()}-${Math.floor(Math.random() * 999)}`,
    name,
    type: 'random',
    salary: 6 + Math.floor(Math.random() * 10),
    plantSkill: plant,
    waterSkill: water,
    harvestSkill: harvest,
    description: 'Случайный работник с непредсказуемыми талантами.',
  }
}

export function getHireCost(type: FarmWorkerType): number {
  if (type === 'random') return 10
  if (type === 'patsavatsa') return 20
  if (type === 'pinguinoidikha') return 15
  return 8
}
