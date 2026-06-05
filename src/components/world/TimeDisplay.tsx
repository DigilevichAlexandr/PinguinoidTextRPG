import { WORLD_DISPLAY_NAME } from '../../constants/lore'
import { TIME_ICONS, TIME_LABELS } from '../../constants/time'
import type { TimeOfDay } from '../../types/world'

interface TimeDisplayProps {
  timeOfDay: TimeOfDay
  gameDay: number
}

export function TimeDisplay({ timeOfDay, gameDay }: TimeDisplayProps) {
  return (
    <div className="rounded-xl border border-ice-800/40 bg-ice-900/30 px-4 py-3">
      <p className="text-xs uppercase tracking-wider text-slate-500">
        {WORLD_DISPLAY_NAME} · День {gameDay}
      </p>
      <p className="flex items-center gap-2 text-sm font-medium text-ice-200">
        <span>{TIME_ICONS[timeOfDay]}</span>
        <span>{TIME_LABELS[timeOfDay]}</span>
      </p>
    </div>
  )
}
