import { getCharacter } from '../../data/characters'
import { getDailyEvent } from '../../data/dailyEvents'
import type { ActiveDailyEvent } from '../../types/dailyEvent'

interface DailyEventViewProps {
  activeEvent: ActiveDailyEvent
  gameDay: number
  companions: string[]
  onChoice: (choiceId?: string) => void
}

export function DailyEventView({
  activeEvent,
  gameDay,
  companions,
  onChoice,
}: DailyEventViewProps) {
  const event = getDailyEvent(activeEvent.eventId)
  if (!event) return null

  const paragraphs = Array.isArray(event.text) ? event.text : [event.text]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <article className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-amber-800/50 bg-slate-900 p-6 shadow-2xl">
        <p className="mb-1 text-xs uppercase tracking-wider text-amber-500/80">
          День {gameDay} · Случайное событие
        </p>
        <h2 className="mb-4 text-xl font-bold text-amber-100">{event.title}</h2>

        <div className="novel-text mb-6 space-y-3 text-slate-300 leading-relaxed">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {companions.length > 0 && (
          <p className="mb-4 text-sm text-sky-300/90">
            Спутники помогают:{' '}
            {companions.map((id) => getCharacter(id)?.name ?? id).join(', ')}
          </p>
        )}

        {event.choices && event.choices.length > 0 ? (
          <ul className="space-y-2">
            {event.choices.map((choice) => (
              <li key={choice.id}>
                <button
                  type="button"
                  onClick={() => onChoice(choice.id)}
                  className="w-full rounded-lg border border-amber-800/40 bg-amber-950/30 px-4 py-3 text-left text-sm text-amber-100 transition hover:bg-amber-950/50"
                >
                  {choice.text}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <button
            type="button"
            onClick={() => onChoice()}
            className="w-full rounded-lg bg-amber-900/50 px-4 py-3 text-sm font-medium text-amber-100 transition hover:bg-amber-900/70"
          >
            Принять судьбу
          </button>
        )}
      </article>
    </div>
  )
}
