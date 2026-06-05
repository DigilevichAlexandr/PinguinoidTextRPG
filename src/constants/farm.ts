import type { FarmPlot, FarmState } from '../types/farm'

export const FARM_SAVE_KEY = 'pinguinoid-farm-save'

export const INITIAL_PLOT_COUNT = 6
export const MAX_PLOT_COUNT = 18
export const GROWTH_PER_DAY = 25
export const WATER_DECAY_PER_DAY = 20
export const MIN_WATER = 30
export const BATAT_BASE_PRICE = 14
export const SEED_PRICE = 4
export const PLANT_SEED_COST = 1
export const WATER_COST = 2
export const DEMAND_MIN = 40
export const DEMAND_MAX = 160

export function createEmptyPlot(): FarmPlot {
  return { status: 'empty', water: 0, growth: 0 }
}

export function createInitialFarmState(): FarmState {
  const now = new Date().toISOString()
  return {
    started: true,
    day: 1,
    money: 80,
    batatStock: 0,
    seeds: 8,
    plots: Array.from({ length: INITIAL_PLOT_COUNT }, createEmptyPlot),
    workers: [],
    upgradeLevels: {},
    demand: 100,
    demandTrend: 'stable',
    activeDisaster: null,
    eventLog: ['Добро пожаловать на Бататную ферму! Посадите первый батат.'],
    totalEarned: 0,
    startedAt: now,
    lastPlayedAt: now,
  }
}
