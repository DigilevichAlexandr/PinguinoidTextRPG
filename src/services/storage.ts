import { INITIAL_INVENTORY } from '../constants/inventory'
import { SAVE_KEY } from '../constants/storage'
import { INITIAL_MYSTERY } from '../constants/mystery'
import { START_LOCATION_ID, START_TIME } from '../constants/time'
import type { GameState } from '../types/game'
import { INITIAL_COMBAT_STATS } from '../constants/combat'
import { createInitialRelationships } from '../utils/relationships'

function normalizeGameState(raw: Partial<GameState> & { started: boolean }): GameState {
  return {
    started: raw.started,
    currentSceneId: raw.currentSceneId ?? 'ch1-found-behind-dumpster',
    stats: raw.stats ?? {
      health: 80,
      money: 47,
      mood: 35,
      reputation: 50,
      hunger: 60,
    },
    inventory: raw.inventory ?? [...INITIAL_INVENTORY],
    visitedScenes: raw.visitedScenes ?? [],
    currentLocationId: raw.currentLocationId ?? START_LOCATION_ID,
    timeOfDay: raw.timeOfDay ?? START_TIME,
    gameView: raw.gameView ?? 'story',
    activeWorldEvent: raw.activeWorldEvent ?? null,
    employedJobId: raw.employedJobId ?? null,
    appliedJobIds: raw.appliedJobIds ?? [],
    rejectedJobIds: raw.rejectedJobIds ?? [],
    activeInterview: raw.activeInterview ?? null,
    mystery: raw.mystery ?? { ...INITIAL_MYSTERY },
    gameDay: raw.gameDay ?? 1,
    activeDailyEvent: raw.activeDailyEvent ?? null,
    triggeredDailyEventIds: raw.triggeredDailyEventIds ?? [],
    relationships: raw.relationships ?? createInitialRelationships(),
    companions: raw.companions ?? [],
    randomNpcInstances: raw.randomNpcInstances ?? [],
    combatStats: raw.combatStats ?? { ...INITIAL_COMBAT_STATS },
    activeCombat: raw.activeCombat ?? null,
    storyFlags: raw.storyFlags ?? [],
    achievedEndings: raw.achievedEndings ?? [],
    storyResumeSceneId: raw.storyResumeSceneId ?? null,
    startedAt: raw.startedAt ?? new Date().toISOString(),
    lastPlayedAt: raw.lastPlayedAt ?? new Date().toISOString(),
  }
}

export function hasSave(): boolean {
  try {
    return localStorage.getItem(SAVE_KEY) !== null
  } catch {
    return false
  }
}

export function loadGame(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return null
    return normalizeGameState(JSON.parse(raw) as Partial<GameState> & { started: boolean })
  } catch {
    return null
  }
}

export function saveGame(state: GameState): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state))
  } catch {
    // LocalStorage недоступен — игра продолжается без сохранения
  }
}

export function deleteSave(): void {
  try {
    localStorage.removeItem(SAVE_KEY)
  } catch {
    // ignore
  }
}
