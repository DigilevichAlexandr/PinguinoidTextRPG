import type { BusinessState, BusinessTypeId } from '../types/business'

export const BUSINESS_SAVE_KEY = 'pinguinoid-business-save'
export const TAX_RATE = 0.12
export const TAX_DAY_INTERVAL = 30
export const INITIAL_MONEY = 200
export const HIRE_COST = 25
export const DEFEND_COST = 40

const emptyBusiness = (): BusinessState['businesses'] => ({
  farm: { level: 0, assignedWorkers: 0 },
  bar: { level: 0, assignedWorkers: 0 },
  'ai-batat': { level: 0, assignedWorkers: 0 },
  delivery: { level: 0, assignedWorkers: 0 },
  'space-export': { level: 0, assignedWorkers: 0 },
})

export function createInitialBusinessState(): BusinessState {
  const now = new Date().toISOString()
  return {
    started: true,
    day: 1,
    money: INITIAL_MONEY,
    totalProfit: 0,
    totalTaxPaid: 0,
    businesses: emptyBusiness(),
    workers: [],
    unassignedWorkers: 0,
    taxRate: TAX_RATE,
    lastDailyIncome: 0,
    lastDailyExpense: 0,
    carrotThreat: 15,
    carrotActionsCount: 0,
    activeSabotage: null,
    eventLog: [
      'Добро пожаловать в бизнес-империю батата!',
      'Мистер Морковка уже косится на ваши планы...',
    ],
    reputation: 50,
    startedAt: now,
    lastPlayedAt: now,
  }
}

export const BUSINESS_TYPE_ORDER: BusinessTypeId[] = [
  'farm',
  'bar',
  'ai-batat',
  'delivery',
  'space-export',
]
