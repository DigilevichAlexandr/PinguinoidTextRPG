import {
  DEFEND_COST,
  HIRE_COST,
  TAX_DAY_INTERVAL,
  TAX_RATE,
} from '../constants/business'
import { BUSINESSES_BY_ID } from '../data/business/businesses'
import {
  CARROT_SABOTAGES,
  CARROT_TAUNTS,
  MR_CARROT_NAME,
  SABOTAGES_BY_ID,
} from '../data/business/carrot'
import { createWorker } from '../data/business/workers'
import type {
  BusinessState,
  BusinessTypeId,
  BusinessUnit,
} from '../types/business'

function log(state: BusinessState, message: string): BusinessState {
  return {
    ...state,
    eventLog: [message, ...state.eventLog].slice(0, 40),
    lastPlayedAt: new Date().toISOString(),
  }
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

function openBusinessCount(state: BusinessState): number {
  return Object.values(state.businesses).filter((b) => b.level > 0).length
}

function getSabotagePenalty(state: BusinessState, businessId: BusinessTypeId): number {
  if (!state.activeSabotage) return 1
  const sabotage = SABOTAGES_BY_ID[state.activeSabotage.sabotageId]
  if (!sabotage) return 1
  if (sabotage.targetBusiness && sabotage.targetBusiness !== businessId) return 1
  return 1 - sabotage.incomePenalty
}

export function calcBusinessIncome(
  state: BusinessState,
  businessId: BusinessTypeId,
  unit: BusinessUnit,
): number {
  if (unit.level <= 0) return 0
  const def = BUSINESSES_BY_ID[businessId]
  if (!def) return 0

  const workerBonus = 1 + unit.assignedWorkers * 0.12
  const repBonus = 0.8 + state.reputation / 250
  const sabotage = getSabotagePenalty(state, businessId)

  return Math.round(def.baseIncome * unit.level * workerBonus * repBonus * sabotage)
}

export function calcDailyIncome(state: BusinessState): number {
  let total = 0
  for (const [id, unit] of Object.entries(state.businesses)) {
    total += calcBusinessIncome(state, id as BusinessTypeId, unit)
  }
  return total
}

export function calcDailyUpkeep(state: BusinessState): number {
  let total = 0
  for (const [id, unit] of Object.entries(state.businesses)) {
    if (unit.level <= 0) continue
    const def = BUSINESSES_BY_ID[id]
    if (def) total += def.dailyUpkeep * unit.level
  }
  return total
}

export function calcSalaries(state: BusinessState): number {
  return state.workers.reduce((s, w) => s + w.salary, 0)
}

export function calcUpgradeCost(businessId: BusinessTypeId, currentLevel: number): number {
  const def = BUSINESSES_BY_ID[businessId]
  if (!def) return 0
  if (currentLevel === 0) return def.openCost
  return Math.round(def.upgradeCost * (1 + currentLevel * 0.35))
}

export function openOrUpgradeBusiness(
  state: BusinessState,
  businessId: BusinessTypeId,
): BusinessState {
  const def = BUSINESSES_BY_ID[businessId]
  const unit = state.businesses[businessId]
  if (!def || !unit) return state

  const cost = calcUpgradeCost(businessId, unit.level)
  if (state.money < cost) return state
  if (unit.level >= def.maxLevel) return state

  const businesses = {
    ...state.businesses,
    [businessId]: { ...unit, level: unit.level + 1 },
  }

  const action = unit.level === 0 ? 'Открыт' : 'Улучшен'
  return log(
    { ...state, money: state.money - cost, businesses },
    `${def.emoji} ${action}: ${def.name} (ур. ${unit.level + 1}). −${cost} зубр.`,
  )
}

export function hireBusinessWorker(state: BusinessState): BusinessState {
  if (state.money < HIRE_COST) return state
  const w = createWorker()
  const worker = { ...w, assignedTo: null as BusinessTypeId | null }
  return log(
    {
      ...state,
      money: state.money - HIRE_COST,
      workers: [...state.workers, worker],
    },
    `👷 Нанят: ${worker.name} (${worker.salary} зубр./день).`,
  )
}

export function fireBusinessWorker(state: BusinessState, workerId: string): BusinessState {
  const worker = state.workers.find((w) => w.id === workerId)
  if (!worker) return state

  let businesses = { ...state.businesses }
  if (worker.assignedTo) {
    const unit = businesses[worker.assignedTo]
    businesses[worker.assignedTo] = {
      ...unit,
      assignedWorkers: Math.max(0, unit.assignedWorkers - 1),
    }
  }

  return log(
    {
      ...state,
      businesses,
      workers: state.workers.filter((w) => w.id !== workerId),
    },
    `👋 Уволен: ${worker.name}.`,
  )
}

export function assignWorker(
  state: BusinessState,
  workerId: string,
  businessId: BusinessTypeId | null,
): BusinessState {
  const worker = state.workers.find((w) => w.id === workerId)
  if (!worker) return state

  let businesses = { ...state.businesses }

  if (worker.assignedTo) {
    const prev = businesses[worker.assignedTo]
    businesses[worker.assignedTo] = {
      ...prev,
      assignedWorkers: Math.max(0, prev.assignedWorkers - 1),
    }
  }

  if (businessId) {
    const unit = businesses[businessId]
    if (unit.level <= 0) return state
    const def = BUSINESSES_BY_ID[businessId]
    const maxWorkers = def ? def.workersPerLevel * unit.level : 0
    if (unit.assignedWorkers >= maxWorkers) return state
    businesses[businessId] = {
      ...unit,
      assignedWorkers: unit.assignedWorkers + 1,
    }
  }

  const workers = state.workers.map((w) =>
    w.id === workerId ? { ...w, assignedTo: businessId } : w,
  )

  const bizLabel = businessId ? BUSINESSES_BY_ID[businessId]?.name ?? businessId : 'резерв'
  return log({ ...state, businesses, workers }, `📋 ${worker.name} → ${bizLabel}.`)
}

function rollCarrotSabotage(state: BusinessState): BusinessState {
  const open = openBusinessCount(state)
  if (open === 0) return state
  if (state.activeSabotage) return state

  const chance = 0.12 + open * 0.04 + state.carrotThreat / 500
  if (Math.random() > chance) return state

  const pool = CARROT_SABOTAGES.filter(
    (s) => !s.targetBusiness || state.businesses[s.targetBusiness]?.level > 0,
  )
  const sabotage = pool[Math.floor(Math.random() * pool.length)]!
  const taunt = CARROT_TAUNTS[Math.floor(Math.random() * CARROT_TAUNTS.length)]!

  return log(
    {
      ...state,
      carrotThreat: clamp(state.carrotThreat + 5, 0, 100),
      carrotActionsCount: state.carrotActionsCount + 1,
      activeSabotage: {
        sabotageId: sabotage.id,
        day: state.day,
        daysLeft: sabotage.duration,
        message: sabotage.description,
      },
    },
    `🥕 ${MR_CARROT_NAME}: ${sabotage.name}! ${taunt}`,
  )
}

function resolveSabotage(state: BusinessState): BusinessState {
  if (!state.activeSabotage) return state
  if (state.activeSabotage.daysLeft > 0) return state
  return log(
    { ...state, activeSabotage: null },
    `✅ Саботаж «${SABOTAGES_BY_ID[state.activeSabotage.sabotageId]?.name}» закончился.`,
  )
}

function tickSabotage(state: BusinessState): BusinessState {
  if (!state.activeSabotage) return state
  const daysLeft = state.activeSabotage.daysLeft - 1
  if (daysLeft <= 0) {
    return resolveSabotage({ ...state, activeSabotage: { ...state.activeSabotage, daysLeft: 0 } })
  }
  return { ...state, activeSabotage: { ...state.activeSabotage, daysLeft } }
}

function maybeLoseWorkerToCarrot(state: BusinessState): BusinessState {
  if (!state.activeSabotage || state.activeSabotage.sabotageId !== 'steal-workers') return state
  if (state.workers.length === 0 || Math.random() > 0.35) return state

  const victim = state.workers[Math.floor(Math.random() * state.workers.length)]!
  return fireBusinessWorker(
    log(state, `🥕 ${MR_CARROT_NAME} переманил ${victim.name}!`),
    victim.id,
  )
}

export function defendAgainstCarrot(state: BusinessState): BusinessState {
  if (!state.activeSabotage) return state
  if (state.money < DEFEND_COST) return state

  const name = SABOTAGES_BY_ID[state.activeSabotage.sabotageId]?.name ?? 'саботаж'
  return log(
    {
      ...state,
      money: state.money - DEFEND_COST,
      activeSabotage: null,
      carrotThreat: Math.max(0, state.carrotThreat - 8),
      reputation: clamp(state.reputation + 3, 0, 100),
    },
    `🛡️ Отбили атаку Морковки («${name}»). −${DEFEND_COST} зубр.`,
  )
}

export function dismissSabotage(state: BusinessState): BusinessState {
  return { ...state, activeSabotage: null }
}

function payTaxes(state: BusinessState, dailyProfit: number): BusinessState {
  if (state.day % TAX_DAY_INTERVAL !== 0) return state
  const taxBase = Math.max(0, dailyProfit * TAX_DAY_INTERVAL)
  const tax = Math.round(taxBase * TAX_RATE)
  if (tax <= 0) return state

  return log(
    {
      ...state,
      money: state.money - tax,
      totalTaxPaid: state.totalTaxPaid + tax,
    },
    `🏛️ Налоги (${Math.round(TAX_RATE * 100)}%): −${tax} зубр. МК благодарит.`,
  )
}

export function advanceBusinessDay(state: BusinessState): BusinessState {
  const income = calcDailyIncome(state)
  let upkeep = calcDailyUpkeep(state)
  const salaries = calcSalaries(state)

  if (state.activeSabotage) {
    const sabotage = SABOTAGES_BY_ID[state.activeSabotage.sabotageId]
    if (sabotage) upkeep += sabotage.extraExpense
  }

  const expenses = upkeep + salaries
  const profit = income - expenses

  let next: BusinessState = {
    ...state,
    day: state.day + 1,
    money: state.money + profit,
    totalProfit: state.totalProfit + Math.max(0, profit),
    lastDailyIncome: income,
    lastDailyExpense: expenses,
    reputation: clamp(
      state.reputation + (profit > 0 ? 1 : -1),
      0,
      100,
    ),
  }

  next = log(
    next,
    `📊 День ${state.day}: доход +${income}, расход −${expenses}, итог ${profit >= 0 ? '+' : ''}${profit} зубр.`,
  )

  next = tickSabotage(next)
  next = maybeLoseWorkerToCarrot(next)
  next = rollCarrotSabotage(next)
  next = payTaxes(next, profit)

  if (next.money < 0) {
    next = log(next, '📉 Банкротство близко! Морковка уже заказывает билборд.')
  }

  return { ...next, lastPlayedAt: new Date().toISOString() }
}

export function getThreatLabel(threat: number): string {
  if (threat >= 70) return 'Критическая'
  if (threat >= 45) return 'Высокая'
  if (threat >= 25) return 'Средняя'
  return 'Низкая'
}
