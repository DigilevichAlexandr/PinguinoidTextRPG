import type { FactionId } from './lore'
import type { StatEffect } from './game'

export type CharacterFactionId = FactionId | 'independent' | 'cartoon' | 'artificial'

export type RelationshipAction = 'befriend' | 'argue' | 'help' | 'betray'

export interface CharacterAbility {
  id: string
  name: string
  description: string
  /** Бонус при путешествии в составе спутников */
  companionBonus?: StatEffect[]
  /** Модификатор к шансу собеседования (%) */
  interviewBonus?: number
  /** Модификатор к случайным событиям */
  eventBonus?: Partial<Record<'mood' | 'money' | 'reputation', number>>
}

export interface GameCharacter {
  id: string
  name: string
  description: string
  faction: CharacterFactionId
  defaultAttitude: string
  abilities: CharacterAbility[]
  portrait: string
  /** Может стать спутником */
  canCompanion: boolean
  /** Минимальный уровень отношений для спутника */
  companionMinRelation: number
  isPlayable?: boolean
}

export interface CharacterRelationship {
  level: number
  met: boolean
  betrayed: boolean
  /** help count for story */
  helpedCount: number
}

export interface RelationshipsState {
  [characterId: string]: CharacterRelationship
}
