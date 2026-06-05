export type FactionId = 'complex' | 'world-corporation' | 'garbage-collectors-union'

export type EncyclopediaCategory =
  | 'world'
  | 'faction'
  | 'character'
  | 'place'
  | 'concept'
  | 'event'

export interface FactionRelation {
  factionId: FactionId
  status: string
}

export interface EncyclopediaEntry {
  id: string
  name: string
  category: EncyclopediaCategory
  description: string
  history: string
  factionRelations: FactionRelation[]
}

export interface Faction {
  id: FactionId
  name: string
  shortName: string
  motto: string
  description: string
  history: string
  goals: string[]
  factionRelations: FactionRelation[]
}

export interface Protagonist {
  name: string
  species: string
  age: string
  description: string
  traits: string[]
  history: string
  factionRelations: FactionRelation[]
}

export interface WorldLore {
  name: string
  era: string
  prehistory: string
  currentState: string
  inhabitants: string[]
  lastJob: string
}
