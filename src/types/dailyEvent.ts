import type { StatEffect } from './game'
import type { ItemGrant } from './item'
import type { TimeOfDay } from './world'

export interface DailyEventChoice {
  id: string
  text: string
  effects?: StatEffect[]
  grantItems?: ItemGrant[]
  unlockMystery?: boolean
}

export interface DailyEvent {
  id: string
  title: string
  text: string | string[]
  effects?: StatEffect[]
  grantItems?: ItemGrant[]
  choices?: DailyEventChoice[]
  unlockMystery?: boolean
  grantClues?: string[]
  /** Предпочтительное время суток (необязательно) */
  timeOfDay?: TimeOfDay[]
  weight?: number
}

export interface ActiveDailyEvent {
  eventId: string
  day: number
}
