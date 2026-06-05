import type { StatEffect } from './game'
import type { ItemGrant } from './item'

export type TimeOfDay = 'morning' | 'day' | 'evening' | 'night'

export type GameView = 'story' | 'explore' | 'jobs' | 'interview' | 'mystery' | 'lore' | 'characters'

export interface NPC {
  id: string
  name: string
  role: string
  description: string
  greeting: string
  talkEffects?: StatEffect[]
  locationId: string
  availableAt?: TimeOfDay[]
}

export interface LocationEvent {
  id: string
  title?: string
  text: string | string[]
  timeOfDay?: TimeOfDay[]
  effects?: StatEffect[]
  grantItems?: ItemGrant[]
  /** Познакомиться с персонажами при событии */
  meetCharacters?: string[]
  /** Начать нестандартный конфликт */
  startCombat?: string
  /** Вес при случайном выборе (чем больше — тем чаще) */
  weight: number
}

export interface Location {
  id: string
  name: string
  description: string
  connections: string[]
  npcIds: string[]
  events: LocationEvent[]
}
