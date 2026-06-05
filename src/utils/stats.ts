import { STAT_LIMITS } from '../constants/stats'
import type { CharacterStats, StatEffect, StatKey } from '../types/game'

export function clampStat(stat: StatKey, value: number): number {
  const { min, max } = STAT_LIMITS[stat]
  return Math.min(max, Math.max(min, value))
}

export function applyEffects(
  stats: CharacterStats,
  effects: StatEffect[],
): CharacterStats {
  const next = { ...stats }

  for (const { stat, value } of effects) {
    next[stat] = clampStat(stat, next[stat] + value)
  }

  return next
}

export function meetsRequirements(
  stats: CharacterStats,
  requires?: Partial<Record<StatKey, { min?: number; max?: number }>>,
): boolean {
  if (!requires) return true

  return Object.entries(requires).every(([key, rule]) => {
    const stat = key as StatKey
    const value = stats[stat]
    if (rule?.min !== undefined && value < rule.min) return false
    if (rule?.max !== undefined && value > rule.max) return false
    return true
  })
}
