import type { StatEffect } from './game'

export type CombatStatKey = 'strength' | 'agility' | 'intelligence' | 'charisma' | 'will'

export interface CombatStats {
  strength: number
  agility: number
  intelligence: number
  charisma: number
  will: number
}

export type AbilityOwner = 'pinguinoid' | 'lenya-hero' | 'veteran-mark' | 'young-dima'

export type CombatWinType =
  | 'pacify'
  | 'persuade'
  | 'distract'
  | 'confuse'
  | 'befriend'
  | 'escape'

export type UnconventionalActionId =
  | 'persuade'
  | 'distract'
  | 'confuse'
  | 'befriend'
  | 'flee'

export interface CombatAbility {
  id: string
  name: string
  description: string
  owner: AbilityOwner
  /** Основная боевая характеристика */
  primaryStat: CombatStatKey
  /** Базовый шанс успеха */
  baseChance: number
  /** Снижение напряжения противника при успехе */
  tensionReduction: number
  /** Стоимость воли при провале */
  willCost: number
  /** Предпочтительный тип победы */
  winType: CombatWinType
  successMessages: string[]
  failMessages: string[]
}

export interface CombatEncounter {
  id: string
  title: string
  intro: string | string[]
  enemyName: string
  enemyDescription: string
  /** Начальное напряжение (100 = враждебен, 0 = успокоён) */
  initialTension: number
  /** Сопротивление нестандартным методам */
  resistance: number
  /** Предпочтительный способ победы */
  preferredWin: CombatWinType
  /** Награда за победу */
  rewards?: StatEffect[]
}

export interface ActiveCombat {
  encounterId: string
  enemyName: string
  enemyDescription: string
  tension: number
  playerResolve: number
  turn: number
  log: string[]
  status: 'active' | 'won' | 'lost' | 'escaped'
  winType?: CombatWinType
  /** Текущая форма пингвиноида в бою */
  form: 'penguin' | 'beast' | 'human'
}
