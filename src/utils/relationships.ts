import {
  RELATION_ACTION_DELTAS,
  RELATION_MAX,
  RELATION_MIN,
  RELATION_STATUS_THRESHOLDS,
  MAX_COMPANIONS,
} from '../constants/characters'
import { getCharacter } from '../data/characters'
import type { RelationshipAction, RelationshipsState } from '../types/character'
import type { Choice, GameState, StatEffect } from '../types/game'
import { applyEffects } from './stats'

export function getRelationStatus(level: number): {
  label: string
  color: string
} {
  for (const t of RELATION_STATUS_THRESHOLDS) {
    if (level >= t.min) return t
  }
  return RELATION_STATUS_THRESHOLDS[RELATION_STATUS_THRESHOLDS.length - 1]!
}

export function clampRelation(level: number): number {
  return Math.min(RELATION_MAX, Math.max(RELATION_MIN, level))
}

export function createInitialRelationships(): RelationshipsState {
  const chars = [
    'pinguinoid',
    'young-dima',
    'veteran-mark',
    'scientist-male',
    'scientist-female',
    'lenya-hero',
    'patsavatsa',
    'sheep-zyuzya',
  ]

  const initial: RelationshipsState = {}

  for (const id of chars) {
    const char = getCharacter(id)
    initial[id] = {
      level: id === 'pinguinoid' ? 100 : char?.id === 'young-dima' ? 25 : char?.id === 'veteran-mark' ? 35 : 0,
      met: id === 'pinguinoid' || id === 'young-dima' || id === 'veteran-mark',
      betrayed: false,
      helpedCount: 0,
    }
  }

  return initial
}

export function changeRelationship(
  relationships: RelationshipsState,
  characterId: string,
  delta: number,
): RelationshipsState {
  const current = relationships[characterId] ?? {
    level: 0,
    met: true,
    betrayed: false,
    helpedCount: 0,
  }

  return {
    ...relationships,
    [characterId]: {
      ...current,
      level: clampRelation(current.level + delta),
      met: true,
    },
  }
}

export function applyRelationshipAction(
  state: GameState,
  characterId: string,
  action: RelationshipAction,
): GameState {
  const char = getCharacter(characterId)
  if (!char || char.isPlayable) return state

  let relationships = changeRelationship(
    state.relationships,
    characterId,
    RELATION_ACTION_DELTAS[action],
  )

  let stats = state.stats
  let companions = [...state.companions]

  const rel = relationships[characterId]!

  if (action === 'help') {
    stats = applyEffects(stats, [
      { stat: 'money', value: -10 },
      { stat: 'reputation', value: 3 },
    ])
    relationships = {
      ...relationships,
      [characterId]: { ...rel, helpedCount: rel.helpedCount + 1 },
    }
  }

  if (action === 'argue') {
    stats = applyEffects(stats, [{ stat: 'mood', value: -5 }])
  }

  if (action === 'befriend') {
    stats = applyEffects(stats, [{ stat: 'mood', value: 5 }])
  }

  if (action === 'betray') {
    relationships = {
      ...relationships,
      [characterId]: {
        ...relationships[characterId]!,
        betrayed: true,
        level: clampRelation(relationships[characterId]!.level - 50),
      },
    }
    companions = companions.filter((id) => id !== characterId)
    stats = applyEffects(stats, [
      { stat: 'reputation', value: -10 },
      { stat: 'mood', value: -8 },
    ])
  }

  return {
    ...state,
    relationships,
    companions,
    stats,
    lastPlayedAt: new Date().toISOString(),
  }
}

export function canRecruitCompanion(
  relationships: RelationshipsState,
  characterId: string,
): boolean {
  const char = getCharacter(characterId)
  const rel = relationships[characterId]
  if (!char?.canCompanion || !rel) return false
  if (rel.betrayed || rel.level < char.companionMinRelation) return false
  return true
}

export function recruitCompanion(state: GameState, characterId: string): GameState {
  if (!canRecruitCompanion(state.relationships, characterId)) return state
  if (state.companions.includes(characterId)) return state
  if (state.companions.length >= MAX_COMPANIONS) return state

  return {
    ...state,
    companions: [...state.companions, characterId],
    lastPlayedAt: new Date().toISOString(),
  }
}

export function dismissCompanion(state: GameState, characterId: string): GameState {
  return {
    ...state,
    companions: state.companions.filter((id) => id !== characterId),
    lastPlayedAt: new Date().toISOString(),
  }
}

export function getCompanionBonuses(companionIds: string[]): {
  interviewBonus: number
  eventBonus: { mood: number; money: number; reputation: number }
  onTravel: StatEffect[]
} {
  let interviewBonus = 0
  const eventBonus = { mood: 0, money: 0, reputation: 0 }
  const onTravel: StatEffect[] = []

  for (const id of companionIds) {
    const char = getCharacter(id)
    if (!char) continue
    for (const ability of char.abilities) {
      if (ability.interviewBonus) interviewBonus += ability.interviewBonus
      if (ability.eventBonus) {
        eventBonus.mood += ability.eventBonus.mood ?? 0
        eventBonus.money += ability.eventBonus.money ?? 0
        eventBonus.reputation += ability.eventBonus.reputation ?? 0
      }
      if (ability.companionBonus) {
        onTravel.push(...ability.companionBonus)
      }
    }
  }

  return { interviewBonus, eventBonus, onTravel }
}

export function meetCharacters(
  relationships: RelationshipsState,
  characterIds: string[],
): RelationshipsState {
  let next = { ...relationships }
  for (const id of characterIds) {
    const current = next[id] ?? {
      level: 0,
      met: false,
      betrayed: false,
      helpedCount: 0,
    }
    next[id] = { ...current, met: true }
  }
  return next
}

export function applyChoiceRelationships(
  state: GameState,
  choice: Choice,
): GameState {
  let relationships = state.relationships
  let companions = [...state.companions]

  if (choice.meetCharacters?.length) {
    relationships = meetCharacters(relationships, choice.meetCharacters)
  }

  if (choice.changeRelationship) {
    relationships = changeRelationship(
      relationships,
      choice.changeRelationship.characterId,
      choice.changeRelationship.delta,
    )
  }

  if (choice.recruitCompanion) {
    const id = choice.recruitCompanion
    if (canRecruitCompanion(relationships, id) && !companions.includes(id)) {
      if (companions.length < MAX_COMPANIONS) {
        companions.push(id)
      }
    }
  }

  return { ...state, relationships, companions }
}

export function meetsRelationshipRequirement(
  relationships: RelationshipsState,
  characterId: string,
  min?: number,
  max?: number,
): boolean {
  const level = relationships[characterId]?.level ?? -100
  if (min !== undefined && level < min) return false
  if (max !== undefined && level > max) return false
  return true
}
