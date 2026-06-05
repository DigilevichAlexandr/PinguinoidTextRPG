import type { StatKey } from './game'
import type { RelationshipsState } from './character'

export interface EndingCondition {
  /** Все флаги должны быть установлены */
  allFlags?: string[]
  /** Хотя бы один из флагов */
  anyFlags?: string[]
  /** Игрок посетил все эти сцены */
  visitedScenes?: string[]
  /** Игрок посетил хотя бы одну сцену */
  anyVisitedScenes?: string[]
  /** Игрок не посещал эти сцены */
  notVisitedScenes?: string[]
  stats?: Partial<Record<StatKey, { min?: number; max?: number }>>
  relationships?: { characterId: string; min?: number; max?: number }[]
  /** Минимум спутников в группе */
  minCompanions?: number
  /** Минимум персонажей с уровнем отношений */
  minHighRelations?: { minLevel: number; count: number }
}

export interface StoryEnding {
  id: string
  title: string
  subtitle: string
  text: string[]
  conditions: EndingCondition
  /** Чем выше — тем приоритетнее при совпадении нескольких концовок */
  priority: number
}

export interface EndingContext {
  storyFlags: string[]
  visitedScenes: string[]
  stats: Record<StatKey, number>
  relationships: RelationshipsState
  companions: string[]
}
