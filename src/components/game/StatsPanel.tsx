import { STAT_ICONS, STAT_LABELS, STAT_LIMITS } from '../../constants/stats'
import type { CharacterStats, StatKey } from '../../types/game'

interface StatsPanelProps {
  stats: CharacterStats
}

const STAT_ORDER: StatKey[] = ['health', 'money', 'mood', 'reputation', 'hunger']

function formatValue(stat: StatKey, value: number): string {
  if (stat === 'money') return `${value} зубр.`
  return `${value}`
}

function barPercent(stat: StatKey, value: number): number {
  const { min, max } = STAT_LIMITS[stat]
  return ((value - min) / (max - min)) * 100
}

function barColor(stat: StatKey, value: number): string {
  const percent = barPercent(stat, value)
  if (stat === 'hunger') {
    if (percent > 70) return 'bg-red-500'
    if (percent > 40) return 'bg-amber-500'
    return 'bg-emerald-500'
  }
  if (percent > 60) return 'bg-emerald-500'
  if (percent > 30) return 'bg-amber-500'
  return 'bg-red-500'
}

export function StatsPanel({ stats }: StatsPanelProps) {
  return (
    <aside className="rounded-xl border border-ice-800/50 bg-ice-900/40 p-4 backdrop-blur-sm">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-ice-200">
        Пингвиноид
      </h2>
      <ul className="space-y-3">
        {STAT_ORDER.map((stat) => {
          const value = stats[stat]
          const percent = barPercent(stat, value)

          return (
            <li key={stat}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-slate-300">
                  {STAT_ICONS[stat]} {STAT_LABELS[stat]}
                </span>
                <span className="font-medium text-slate-100">
                  {formatValue(stat, value)}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColor(stat, value)}`}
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
