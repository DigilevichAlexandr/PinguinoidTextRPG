import {
  COMBAT_STAT_ICONS,
  COMBAT_STAT_LABELS,
  COMBAT_STAT_LIMITS,
} from '../../constants/combat'
import type { CombatStats, CombatStatKey } from '../../types/combat'

interface CombatStatsPanelProps {
  stats: CombatStats
}

const ORDER: CombatStatKey[] = [
  'strength',
  'agility',
  'intelligence',
  'charisma',
  'will',
]

export function CombatStatsPanel({ stats }: CombatStatsPanelProps) {
  return (
    <aside className="rounded-xl border border-rose-800/40 bg-rose-950/20 p-4">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-rose-200">
        Боевые характеристики
      </h2>
      <ul className="space-y-2">
        {ORDER.map((stat) => {
          const value = stats[stat]
          const { min, max } = COMBAT_STAT_LIMITS[stat]
          const percent = ((value - min) / (max - min)) * 100

          return (
            <li key={stat}>
              <div className="mb-0.5 flex justify-between text-xs">
                <span className="text-slate-400">
                  {COMBAT_STAT_ICONS[stat]} {COMBAT_STAT_LABELS[stat]}
                </span>
                <span className="font-medium text-slate-200">{value}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-rose-500/80"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
