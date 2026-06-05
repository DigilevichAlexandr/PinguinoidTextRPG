import type { CombatStatKey, CombatStats } from '../types/combat'

export const INITIAL_COMBAT_STATS: CombatStats = {
  strength: 12,
  agility: 14,
  intelligence: 16,
  charisma: 13,
  will: 15,
}

export const COMBAT_STAT_LIMITS: Record<CombatStatKey, { min: number; max: number }> = {
  strength: { min: 1, max: 30 },
  agility: { min: 1, max: 30 },
  intelligence: { min: 1, max: 30 },
  charisma: { min: 1, max: 30 },
  will: { min: 1, max: 30 },
}

export const COMBAT_STAT_LABELS: Record<CombatStatKey, string> = {
  strength: 'Сила',
  agility: 'Ловкость',
  intelligence: 'Интеллект',
  charisma: 'Харизма',
  will: 'Воля',
}

export const COMBAT_STAT_ICONS: Record<CombatStatKey, string> = {
  strength: '💪',
  agility: '🌀',
  intelligence: '🧠',
  charisma: '✨',
  will: '🔥',
}

export const MAX_TENSION = 100
export const MAX_PLAYER_RESOLVE = 100
export const FORM_BONUSES = {
  penguin: { strength: 0, agility: 2, intelligence: 0, charisma: 2, will: 1 },
  beast: { strength: 4, agility: 3, intelligence: -2, charisma: -3, will: 2 },
  human: { strength: -1, agility: 0, intelligence: 2, charisma: 3, will: 0 },
} as const
