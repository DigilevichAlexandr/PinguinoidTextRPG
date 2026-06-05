export type PlotStatus = 'empty' | 'planted' | 'growing' | 'ready' | 'wilted'

export interface FarmPlot {
  status: PlotStatus
  water: number
  growth: number
}

export type FarmWorkerType = 'zyuzya' | 'patsavatsa' | 'pinguinoidikha' | 'random'

export interface FarmWorker {
  id: string
  name: string
  type: FarmWorkerType
  salary: number
  plantSkill: number
  waterSkill: number
  harvestSkill: number
  description: string
}

export interface FarmUpgrade {
  id: string
  name: string
  description: string
  cost: number
  maxLevel: number
}

export interface FarmDisaster {
  id: string
  name: string
  description: string
  isPositive?: boolean
}

export interface ActiveFarmDisaster {
  disasterId: string
  day: number
  duration: number
  message: string
}

export interface FarmTradeOffer {
  type: 'sell' | 'buy_seeds'
  amount: number
  pricePerUnit: number
}

export interface FarmState {
  started: boolean
  day: number
  money: number
  batatStock: number
  seeds: number
  plots: FarmPlot[]
  workers: FarmWorker[]
  upgradeLevels: Record<string, number>
  /** Спрос на батат в % (50–150) */
  demand: number
  demandTrend: 'up' | 'down' | 'stable'
  activeDisaster: ActiveFarmDisaster | null
  eventLog: string[]
  totalEarned: number
  startedAt: string
  lastPlayedAt: string
}
