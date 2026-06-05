export type BusinessTypeId =
  | 'farm'
  | 'bar'
  | 'ai-batat'
  | 'delivery'
  | 'space-export'

export interface BusinessUnit {
  level: number
  assignedWorkers: number
}

export interface BusinessDefinition {
  id: BusinessTypeId
  name: string
  description: string
  emoji: string
  openCost: number
  upgradeCost: number
  maxLevel: number
  dailyUpkeep: number
  baseIncome: number
  workersPerLevel: number
}

export interface BusinessWorker {
  id: string
  name: string
  salary: number
  skill: number
  assignedTo: BusinessTypeId | null
}

export interface CarrotSabotage {
  id: string
  name: string
  description: string
  incomePenalty: number
  extraExpense: number
  duration: number
  targetBusiness?: BusinessTypeId
}

export interface ActiveSabotage {
  sabotageId: string
  day: number
  daysLeft: number
  message: string
}

export interface BusinessState {
  started: boolean
  day: number
  money: number
  totalProfit: number
  totalTaxPaid: number
  businesses: Record<BusinessTypeId, BusinessUnit>
  workers: BusinessWorker[]
  unassignedWorkers: number
  taxRate: number
  lastDailyIncome: number
  lastDailyExpense: number
  carrotThreat: number
  carrotActionsCount: number
  activeSabotage: ActiveSabotage | null
  eventLog: string[]
  reputation: number
  startedAt: string
  lastPlayedAt: string
}
