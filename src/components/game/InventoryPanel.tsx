import { useState } from 'react'
import { ITEM_TYPE_LABELS } from '../../constants/inventory'
import { getItem } from '../../data/items'
import type { InventorySlot } from '../../types/item'
import { formatItemEffects } from '../../utils/inventory'

interface InventoryPanelProps {
  inventory: InventorySlot[]
  onUseItem: (itemId: string) => void
}

export function InventoryPanel({ inventory, onUseItem }: InventoryPanelProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (inventory.length === 0) {
    return (
      <aside className="rounded-xl border border-ice-800/50 bg-ice-900/40 p-4 backdrop-blur-sm">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-ice-200">
          Инвентарь
        </h2>
        <p className="text-sm text-slate-500">Пусто. Пингвиноид беден душой и сумкой.</p>
      </aside>
    )
  }

  const selected = selectedId ? getItem(selectedId) : null
  const selectedSlot = inventory.find((s) => s.itemId === selectedId)

  return (
    <aside className="rounded-xl border border-ice-800/50 bg-ice-900/40 p-4 backdrop-blur-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ice-200">
        Инвентарь
      </h2>

      <ul className="mb-3 space-y-1">
        {inventory.map((slot) => {
          const item = getItem(slot.itemId)
          if (!item) return null
          const isActive = selectedId === slot.itemId

          return (
            <li key={slot.itemId}>
              <button
                type="button"
                onClick={() =>
                  setSelectedId(isActive ? null : slot.itemId)
                }
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                  isActive
                    ? 'bg-ice-800/50 text-ice-100'
                    : 'text-slate-300 hover:bg-ice-800/30'
                }`}
              >
                <span className="truncate">{item.name}</span>
                {slot.quantity > 1 && (
                  <span className="ml-2 shrink-0 text-xs text-slate-500">
                    ×{slot.quantity}
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      {selected && selectedSlot && (
        <div className="border-t border-ice-800/40 pt-3">
          <p className="mb-1 text-sm font-medium text-ice-100">{selected.name}</p>
          <p className="mb-2 text-xs text-slate-500">
            {ITEM_TYPE_LABELS[selected.type]} · ~{selected.cost} зубр.
          </p>
          <p className="mb-3 text-sm text-slate-400 leading-relaxed">
            {selected.description}
          </p>

          {selected.useEffects && selected.useEffects.length > 0 && (
            <p className="mb-3 text-xs text-ice-200/80">
              Эффект: {formatItemEffects(selected.useEffects)}
            </p>
          )}

          {selected.usable && (
            <button
              type="button"
              onClick={() => onUseItem(selected.id)}
              className="w-full rounded-lg bg-ice-800/60 px-3 py-2 text-sm font-medium text-ice-100 transition hover:bg-ice-800 active:scale-[0.98]"
            >
              {selected.consumable ? 'Использовать' : 'Применить'}
            </button>
          )}
        </div>
      )}
    </aside>
  )
}
