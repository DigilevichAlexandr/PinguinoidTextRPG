import {
  BATAT_BASE_PRICE,
  createEmptyPlot,
  DEMAND_MAX,
  DEMAND_MIN,
  GROWTH_PER_DAY,
  INITIAL_PLOT_COUNT,
  MAX_PLOT_COUNT,
  MIN_WATER,
  PLANT_SEED_COST,
  SEED_PRICE,
  WATER_COST,
  WATER_DECAY_PER_DAY,
} from '../constants/farm'
import { DISASTERS_BY_ID, FARM_DISASTERS } from '../data/farm/disasters'
import { UPGRADES_BY_ID } from '../data/farm/upgrades'
import type { FarmPlot, FarmState, FarmWorkerType, PlotStatus } from '../types/farm'
import { createFixedWorker, createRandomWorker } from '../data/farm/workers'

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

function getPlotCount(state: FarmState): number {
  const expansion = state.upgradeLevels.expansion ?? 0
  return Math.min(MAX_PLOT_COUNT, INITIAL_PLOT_COUNT + expansion * 2)
}

function ensurePlots(state: FarmState): FarmPlot[] {
  const count = getPlotCount(state)
  const plots = [...state.plots]
  while (plots.length < count) plots.push(createEmptyPlot())
  return plots.slice(0, count)
}

function growthBonus(state: FarmState): number {
  return (state.upgradeLevels.greenhouse ?? 0) * 5
}

function sellBonus(state: FarmState): number {
  return (state.upgradeLevels.warehouse ?? 0) * 5
}

function sprinklerBonus(state: FarmState): number {
  return (state.upgradeLevels.sprinkler ?? 0) * 15
}

function salaryDiscount(state: FarmState): number {
  return (state.upgradeLevels['worker-house'] ?? 0) * 2
}

export function getBatatPrice(state: FarmState): number {
  const bonus = sellBonus(state)
  const market = (state.upgradeLevels['market-stall'] ?? 0) * 3
  const multiplier = (state.demand + bonus + market) / 100
  return Math.max(1, Math.round(BATAT_BASE_PRICE * multiplier))
}

export function getUpgradeCost(upgradeId: string, currentLevel: number): number {
  const upgrade = UPGRADES_BY_ID[upgradeId]
  if (!upgrade) return 0
  return Math.round(upgrade.cost * (1 + currentLevel * 0.4))
}

function log(state: FarmState, message: string): FarmState {
  const eventLog = [message, ...state.eventLog].slice(0, 30)
  return { ...state, eventLog, lastPlayedAt: new Date().toISOString() }
}

export function plantBatat(state: FarmState, plotIndex: number): FarmState {
  if (state.seeds < PLANT_SEED_COST) return state
  const plots = ensurePlots(state)
  const plot = plots[plotIndex]
  if (!plot || plot.status !== 'empty') return state

  plots[plotIndex] = { status: 'planted', water: 50, growth: 0 }
  return log(
    { ...state, plots, seeds: state.seeds - PLANT_SEED_COST },
    `🌱 Посажен батат на грядке ${plotIndex + 1}.`,
  )
}

export function plantAll(state: FarmState): FarmState {
  let next = state
  const plots = ensurePlots(state)
  for (let i = 0; i < plots.length; i++) {
    if (plots[i]?.status === 'empty' && next.seeds >= PLANT_SEED_COST) {
      next = plantBatat(next, i)
    }
  }
  return next
}

export function waterBatat(state: FarmState, plotIndex: number): FarmState {
  if (state.money < WATER_COST) return state
  const plots = ensurePlots(state)
  const plot = plots[plotIndex]
  if (!plot || plot.status === 'empty') return state

  plots[plotIndex] = { ...plot, water: clamp(plot.water + 40, 0, 100) }
  return log(
    { ...state, plots, money: state.money - WATER_COST },
    `💧 Грядка ${plotIndex + 1} полита.`,
  )
}

export function waterAll(state: FarmState): FarmState {
  let next = state
  const plots = ensurePlots(state)
  for (let i = 0; i < plots.length; i++) {
    const p = plots[i]
    if (p && p.status !== 'empty' && next.money >= WATER_COST) {
      next = waterBatat(next, i)
    }
  }
  return next
}

export function harvestPlot(state: FarmState, plotIndex: number): FarmState {
  const plots = ensurePlots(state)
  const plot = plots[plotIndex]
  if (!plot || plot.status !== 'ready') return state

  plots[plotIndex] = createEmptyPlot()
  return log(
    { ...state, plots, batatStock: state.batatStock + 1 },
    `🍠 Собран батат с грядки ${plotIndex + 1}.`,
  )
}

export function harvestAll(state: FarmState): FarmState {
  let next = state
  const plots = ensurePlots(state)
  for (let i = 0; i < plots.length; i++) {
    if (plots[i]?.status === 'ready') next = harvestPlot(next, i)
  }
  return next
}

export function sellBatat(state: FarmState, amount: number): FarmState {
  const sell = Math.min(amount, state.batatStock)
  if (sell <= 0) return state
  const price = getBatatPrice(state)
  const income = sell * price
  return log(
    {
      ...state,
      batatStock: state.batatStock - sell,
      money: state.money + income,
      totalEarned: state.totalEarned + income,
    },
    `💰 Продано ${sell} батат(ов) по ${price} зубр. = ${income} зубр.`,
  )
}

export function buySeeds(state: FarmState, amount: number): FarmState {
  const cost = amount * SEED_PRICE
  if (state.money < cost || amount <= 0) return state
  return log(
    { ...state, money: state.money - cost, seeds: state.seeds + amount },
    `🛒 Куплено ${amount} семян за ${cost} зубр.`,
  )
}

export function hireWorker(state: FarmState, type: FarmWorkerType): FarmState {
  const worker =
    type === 'random' ? createRandomWorker() : createFixedWorker(type)
  if (!worker) return state

  const already = state.workers.some((w) => w.type === type && type !== 'random')
  if (already) return log(state, `⚠️ ${worker.name} уже работает на ферме.`)

  const hireCost = type === 'random' ? 10 : type === 'patsavatsa' ? 20 : type === 'pinguinoidikha' ? 15 : 8
  if (state.money < hireCost) return state

  return log(
    {
      ...state,
      money: state.money - hireCost,
      workers: [...state.workers, worker],
    },
    `👷 Нанят работник: ${worker.name}.`,
  )
}

export function fireWorker(state: FarmState, workerId: string): FarmState {
  const worker = state.workers.find((w) => w.id === workerId)
  if (!worker) return state
  return log(
    { ...state, workers: state.workers.filter((w) => w.id !== workerId) },
    `👋 ${worker.name} ушёл с фермы.`,
  )
}

export function buyUpgrade(state: FarmState, upgradeId: string): FarmState {
  const upgrade = UPGRADES_BY_ID[upgradeId]
  if (!upgrade) return state
  const level = state.upgradeLevels[upgradeId] ?? 0
  if (level >= upgrade.maxLevel) return state

  const cost = getUpgradeCost(upgradeId, level)
  if (state.money < cost) return state

  const upgradeLevels = { ...state.upgradeLevels, [upgradeId]: level + 1 }
  let next: FarmState = { ...state, money: state.money - cost, upgradeLevels }

  if (upgradeId === 'expansion') {
    next.plots = ensurePlots(next)
  }

  return log(next, `🏗️ Улучшение: ${upgrade.name} (ур. ${level + 1}).`)
}

function growPlots(state: FarmState): FarmPlot[] {
  const bonus = growthBonus(state)
  return ensurePlots(state).map((plot) => {
    if (plot.status === 'empty' || plot.status === 'wilted') return plot

    let water = plot.water - WATER_DECAY_PER_DAY
    let growth = plot.growth
    let status: PlotStatus = plot.status

    if (water < MIN_WATER) {
      water = Math.max(0, water)
      if (plot.status === 'ready') {
        status = 'wilted'
      } else if (plot.status !== 'planted') {
        growth = Math.max(0, growth - 10)
      }
    } else {
      if (status === 'planted') status = 'growing'
      growth = clamp(growth + GROWTH_PER_DAY + bonus, 0, 100)
      if (growth >= 100) status = 'ready'
    }

    return { status, water: clamp(water, 0, 100), growth }
  })
}

function applyWorkerActions(state: FarmState): { state: FarmState; messages: string[] } {
  let plots = ensurePlots(state)
  let seeds = state.seeds
  const messages: string[] = []

  for (const worker of state.workers) {
    if (worker.plantSkill > 2 && seeds >= PLANT_SEED_COST) {
      const idx = plots.findIndex((p) => p.status === 'empty')
      if (idx >= 0) {
        plots[idx] = { status: 'planted', water: 45, growth: 0 }
        seeds -= PLANT_SEED_COST
        messages.push(`${worker.name} посадил батат.`)
      }
    }

    if (worker.waterSkill > 2) {
      const idx = plots.findIndex((p) => p.status !== 'empty' && p.water < 60)
      if (idx >= 0) {
        plots[idx] = { ...plots[idx]!, water: clamp(plots[idx]!.water + 30, 0, 100) }
        messages.push(`${worker.name} полил грядку.`)
      }
    }

    if (worker.harvestSkill > 2) {
      const idx = plots.findIndex((p) => p.status === 'ready')
      if (idx >= 0) {
        plots[idx] = createEmptyPlot()
        state = { ...state, batatStock: state.batatStock + 1 }
        messages.push(`${worker.name} собрал урожай.`)
      }
    }

    if (worker.type === 'patsavatsa' && Math.random() < 0.2) {
      state = { ...state, batatStock: state.batatStock + 1 }
      messages.push('Пацаваца нашёл «лишний» батат. Откуда?')
    }
  }

  return { state: { ...state, plots, seeds }, messages }
}

function rollDisaster(state: FarmState): FarmState {
  if (state.activeDisaster) return state
  if (Math.random() > 0.22) return state

  const disaster = FARM_DISASTERS[Math.floor(Math.random() * FARM_DISASTERS.length)]!
  let next = state
  let plots = ensurePlots(state)
  let demand = state.demand
  let message = disaster.description

  switch (disaster.id) {
    case 'drought':
      plots = plots.map((p) =>
        p.status === 'empty' ? p : { ...p, water: Math.max(0, p.water - 35) },
      )
      break
    case 'pests':
      plots = plots.map((p) =>
        p.status === 'growing' ? { ...p, growth: Math.max(0, p.growth - 20) } : p,
      )
      break
    case 'hail':
      plots = plots.map((p) =>
        p.status === 'ready' && Math.random() < 0.35 ? createEmptyPlot() : p,
      )
      message += ' Часть урожая погибла.'
      break
    case 'market-crash':
      demand = clamp(demand - 30, DEMAND_MIN, DEMAND_MAX)
      break
    case 'thief':
      next = { ...next, batatStock: Math.max(0, next.batatStock - Math.ceil(next.batatStock * 0.3)) }
      break
    case 'cartoon-invasion':
      plots = plots.map((p) =>
        p.status !== 'empty' ? { ...p, growth: Math.max(0, p.growth - 8) } : p,
      )
      break
    case 'batat-fever':
      demand = clamp(demand + 35, DEMAND_MIN, DEMAND_MAX)
      break
    case 'fertilizer-rain':
      plots = plots.map((p) =>
        p.status !== 'empty' ? { ...p, growth: clamp(p.growth + 20, 0, 100) } : p,
      )
      break
  }

  return log(
    {
      ...next,
      plots,
      demand,
      activeDisaster: {
        disasterId: disaster.id,
        day: state.day,
        duration: disaster.isPositive ? 1 : 2,
        message,
      },
    },
    `${disaster.isPositive ? '✨' : '⚠️'} ${disaster.name}: ${message}`,
  )
}

function updateDemand(state: FarmState): FarmState {
  const market = (state.upgradeLevels['market-stall'] ?? 0) * 2
  const roll = Math.floor(Math.random() * 21) - 10 + market
  let demand = clamp(state.demand + roll, DEMAND_MIN, DEMAND_MAX)
  let trend: FarmState['demandTrend'] = 'stable'
  if (roll > 3) trend = 'up'
  if (roll < -3) trend = 'down'

  if (state.activeDisaster?.disasterId === 'market-crash') {
    demand = clamp(demand - 5, DEMAND_MIN, DEMAND_MAX)
    trend = 'down'
  }

  return { ...state, demand, demandTrend: trend }
}

function paySalaries(state: FarmState): FarmState {
  const discount = salaryDiscount(state)
  const total = state.workers.reduce((s, w) => s + Math.max(1, w.salary - discount), 0)
  if (total <= 0) return state
  return log(
    { ...state, money: state.money - total },
    `💸 Зарплаты работникам: −${total} зубр.`,
  )
}

export function advanceFarmDay(state: FarmState): FarmState {
  let next = { ...state, day: state.day + 1 }

  const sprinkler = sprinklerBonus(next)
  if (sprinkler > 0) {
    next.plots = ensurePlots(next).map((p) =>
      p.status === 'empty' ? p : { ...p, water: clamp(p.water + sprinkler, 0, 100) },
    )
  }

  const workerResult = applyWorkerActions(next)
  next = workerResult.state
  next.plots = growPlots(next)

  for (const msg of workerResult.messages) {
    next = log(next, `👷 ${msg}`)
  }

  next = updateDemand(next)
  next = rollDisaster(next)
  next = paySalaries(next)

  if (next.activeDisaster && next.day - next.activeDisaster.day >= next.activeDisaster.duration) {
    next = { ...next, activeDisaster: null }
  }

  if (next.money < 0) {
    next = log(next, '📉 Долги растут! Продайте батат срочно.')
  }

  return { ...next, lastPlayedAt: new Date().toISOString() }
}

export function dismissFarmDisaster(state: FarmState): FarmState {
  return { ...state, activeDisaster: null }
}

export function getPlotEmoji(plot: FarmPlot): string {
  switch (plot.status) {
    case 'empty':
      return '🟫'
    case 'planted':
      return '🌱'
    case 'growing':
      return plot.growth > 60 ? '🌿' : '🪴'
    case 'ready':
      return '🍠'
    case 'wilted':
      return '🥀'
  }
}

export function getDemandLabel(trend: FarmState['demandTrend']): string {
  if (trend === 'up') return '📈 растёт'
  if (trend === 'down') return '📉 падает'
  return '➡️ стабилен'
}

export function getDisasterName(id: string): string {
  return DISASTERS_BY_ID[id]?.name ?? id
}
