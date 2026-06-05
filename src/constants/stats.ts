import type { CharacterStats, StatKey } from '../types/game'

export const INITIAL_STATS: CharacterStats = {
  health: 80,
  money: 47,
  mood: 35,
  reputation: 50,
  hunger: 60,
}

export const STAT_LIMITS: Record<StatKey, { min: number; max: number }> = {
  health: { min: 0, max: 100 },
  money: { min: 0, max: 9999 },
  mood: { min: 0, max: 100 },
  reputation: { min: 0, max: 100 },
  hunger: { min: 0, max: 100 },
}

export const STAT_LABELS: Record<StatKey, string> = {
  health: 'Здоровье',
  money: 'Деньги',
  mood: 'Настроение',
  reputation: 'Репутация',
  hunger: 'Голод',
}

export const STAT_ICONS: Record<StatKey, string> = {
  health: '❤️',
  money: '💰',
  mood: '😔',
  reputation: '⭐',
  hunger: '🐟',
}
