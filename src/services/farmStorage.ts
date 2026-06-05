import { FARM_SAVE_KEY, createInitialFarmState } from '../constants/farm'
import type { FarmState } from '../types/farm'

function normalize(raw: Partial<FarmState> & { started: boolean }): FarmState {
  const base = createInitialFarmState()
  return {
    ...base,
    ...raw,
    plots: raw.plots ?? base.plots,
    workers: raw.workers ?? [],
    upgradeLevels: raw.upgradeLevels ?? {},
    eventLog: raw.eventLog ?? base.eventLog,
    startedAt: raw.startedAt ?? base.startedAt,
    lastPlayedAt: raw.lastPlayedAt ?? new Date().toISOString(),
  }
}

export function hasFarmSave(): boolean {
  try {
    return localStorage.getItem(FARM_SAVE_KEY) !== null
  } catch {
    return false
  }
}

export function loadFarm(): FarmState | null {
  try {
    const raw = localStorage.getItem(FARM_SAVE_KEY)
    if (!raw) return null
    return normalize(JSON.parse(raw) as Partial<FarmState> & { started: boolean })
  } catch {
    return null
  }
}

export function saveFarm(state: FarmState): void {
  try {
    localStorage.setItem(FARM_SAVE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

export function deleteFarmSave(): void {
  try {
    localStorage.removeItem(FARM_SAVE_KEY)
  } catch {
    // ignore
  }
}
