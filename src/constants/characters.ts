import type { RelationshipAction } from '../types/character'

export const RELATION_MIN = -100
export const RELATION_MAX = 100
export const MAX_COMPANIONS = 2

export const RELATION_ACTION_DELTAS: Record<RelationshipAction, number> = {
  befriend: 15,
  argue: -20,
  help: 25,
  betray: -50,
}

export const RELATION_STATUS_THRESHOLDS = [
  { min: 50, label: 'Союзник', color: 'text-emerald-400' },
  { min: 10, label: 'Друг', color: 'text-sky-400' },
  { min: -9, label: 'Нейтрал', color: 'text-slate-400' },
  { min: -49, label: 'Холод', color: 'text-amber-400' },
  { min: -100, label: 'Враг', color: 'text-red-400' },
] as const
