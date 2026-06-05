import { getItem } from '../data/items'
import type { ItemGrant, InventorySlot } from '../types/item'
import type { StatEffect } from '../types/game'

export function addItem(
  inventory: InventorySlot[],
  itemId: string,
  quantity = 1,
): InventorySlot[] {
  if (!getItem(itemId) || quantity <= 0) return inventory

  const existing = inventory.find((slot) => slot.itemId === itemId)

  if (existing) {
    return inventory.map((slot) =>
      slot.itemId === itemId
        ? { ...slot, quantity: slot.quantity + quantity }
        : slot,
    )
  }

  return [...inventory, { itemId, quantity }]
}

export function addItems(
  inventory: InventorySlot[],
  grants: ItemGrant[],
): InventorySlot[] {
  return grants.reduce(
    (acc, grant) => addItem(acc, grant.itemId, grant.quantity ?? 1),
    inventory,
  )
}

export function removeItem(
  inventory: InventorySlot[],
  itemId: string,
  quantity = 1,
): InventorySlot[] {
  return inventory
    .map((slot) => {
      if (slot.itemId !== itemId) return slot
      return { ...slot, quantity: slot.quantity - quantity }
    })
    .filter((slot) => slot.quantity > 0)
}

export function hasItem(
  inventory: InventorySlot[],
  itemId: string,
  quantity = 1,
): boolean {
  const slot = inventory.find((s) => s.itemId === itemId)
  return (slot?.quantity ?? 0) >= quantity
}

export function formatItemEffects(effects: StatEffect[]): string {
  const labels: Record<string, string> = {
    health: 'здоровье',
    money: 'деньги',
    mood: 'настроение',
    reputation: 'репутация',
    hunger: 'голод',
  }

  return effects
    .map((e) => {
      const sign = e.value > 0 ? '+' : ''
      return `${labels[e.stat]} ${sign}${e.value}`
    })
    .join(', ')
}
