import type { StatEffect } from './game'

export type ItemType = 'consumable' | 'document' | 'device' | 'misc'

export interface ItemDefinition {
  id: string
  name: string
  description: string
  type: ItemType
  /** Примерная стоимость в зубрах */
  cost: number
  /** Эффекты при использовании */
  useEffects?: StatEffect[]
  /** Тратится при использовании */
  consumable: boolean
  /** Можно активировать из инвентаря */
  usable: boolean
}

export interface InventorySlot {
  itemId: string
  quantity: number
}

export interface ItemGrant {
  itemId: string
  quantity?: number
}
