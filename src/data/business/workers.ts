const WORKER_NAMES = [
  'Дима Бизнесов',
  'Марк Счётовод',
  'Зюзя Кадров',
  'Пингвиноидиха CFO',
  'Бухгалтер NFT',
  'Стажёр Зубр',
  'Менеджер Синергии',
  'Курьер Кря',
  'Айтишник Батат',
  'Охранник Грядка',
]

export function createWorker(): {
  id: string
  name: string
  salary: number
  skill: number
} {
  const name = WORKER_NAMES[Math.floor(Math.random() * WORKER_NAMES.length)]!
  return {
    id: `biz-worker-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
    name,
    salary: 8 + Math.floor(Math.random() * 8),
    skill: 1 + Math.floor(Math.random() * 5),
  }
}
