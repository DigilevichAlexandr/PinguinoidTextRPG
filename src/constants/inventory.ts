import type { InventorySlot } from '../types/item'

export const INITIAL_INVENTORY: InventorySlot[] = [
  { itemId: 'cracked-phone', quantity: 1 },
  { itemId: 'resume', quantity: 1 },
  { itemId: 'pelmeni-pack', quantity: 1 },
]

export const ITEM_TYPE_LABELS: Record<
  import('../types/item').ItemType,
  string
> = {
  consumable: 'Расходник',
  document: 'Документ',
  device: 'Устройство',
  misc: 'Разное',
}
