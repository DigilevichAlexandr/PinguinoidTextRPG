import { cluesById } from '../../data/mystery'
import type { MysteryState } from '../../types/mystery'

interface InvestigationPanelProps {
  mystery: MysteryState
  onOpenMystery: () => void
}

const STAGE_LABELS = [
  'Не начато',
  'Первые знаки',
  'Сбор улик',
  'Контакт с Орденом',
  'Расследование',
  'Подготовка к разоблачению',
  'Разоблачение',
  'Дело закрыто',
]

export function InvestigationPanel({ mystery, onOpenMystery }: InvestigationPanelProps) {
  if (!mystery.unlocked) return null

  return (
    <aside className="rounded-xl border border-purple-900/40 bg-purple-950/30 p-4 backdrop-blur-sm">
      <h2 className="mb-1 text-sm font-semibold uppercase tracking-wider text-purple-200">
        Орден Опоздавших
      </h2>
      <p className="mb-3 text-xs text-purple-300/70">
        {STAGE_LABELS[mystery.stage] ?? 'Расследование'}
      </p>

      {mystery.cluesFound.length > 0 && (
        <ul className="mb-3 space-y-1">
          {mystery.cluesFound.map((id) => {
            const clue = cluesById[id]
            return (
              <li key={id} className="text-xs text-slate-400">
                🔍 {clue?.name ?? id}
              </li>
            )
          })}
        </ul>
      )}

      {mystery.unlockedLocationIds.length > 0 && (
        <p className="mb-3 text-xs text-slate-500">
          Скрытые локации: {mystery.unlockedLocationIds.length}
        </p>
      )}

      <button
        type="button"
        onClick={onOpenMystery}
        className="w-full rounded-lg bg-purple-900/50 px-3 py-2 text-sm font-medium text-purple-100 transition hover:bg-purple-900/70"
      >
        {mystery.completed ? 'Архив дела' : 'Продолжить расследование'}
      </button>
    </aside>
  )
}
