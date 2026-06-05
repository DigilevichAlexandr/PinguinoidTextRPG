import { getAttitude } from '../../data/randomNpcs/attitudes'
import { getLocation, getNpc } from '../../data/world'
import { RANDOM_NPC_PREFIX } from '../../constants/randomNpc'
import type { GameState } from '../../types/game'
import type { LocationEvent } from '../../types/world'
import { isNpcAvailable } from '../../utils/world'

interface LocationViewProps {
  gameState: GameState
  activeEvent: LocationEvent | null
  onTalkToNpc: (npcId: string) => void
  onDismissEvent: () => void
  onExplore: () => void
  onMeetRandomNpc: () => void
  onStartRandomCombat: () => void
}

export function LocationView({
  gameState,
  activeEvent,
  onTalkToNpc,
  onDismissEvent,
  onExplore,
  onMeetRandomNpc,
  onStartRandomCombat,
}: LocationViewProps) {
  const location = getLocation(gameState.currentLocationId)
  if (!location) return null

  const npcs = location.npcIds
    .map((id) => getNpc(id))
    .filter((npc) => npc && isNpcAvailable(npc, gameState.timeOfDay))

  const randomNpcs = gameState.randomNpcInstances.filter(
    (n) => n.locationId === location.id && n.gameDay === gameState.gameDay,
  )

  const canMeetMore = randomNpcs.length < 3

  const paragraphs = activeEvent
    ? Array.isArray(activeEvent.text)
      ? activeEvent.text
      : [activeEvent.text]
    : [location.description]

  return (
    <article
      data-testid="location-view"
      className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm"
    >
      <h2 className="mb-1 text-xl font-bold text-ice-100">{location.name}</h2>
      {activeEvent?.title && (
        <p className="mb-4 text-sm text-amber-400/90">Событие: {activeEvent.title}</p>
      )}

      <div className="novel-text mb-6 space-y-4 text-base text-slate-300 leading-relaxed">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="indent-4 first:indent-0">
            {paragraph}
          </p>
        ))}
      </div>

      {activeEvent && (
        <button
          type="button"
          onClick={onDismissEvent}
          className="mb-6 w-full rounded-lg border border-ice-800/60 px-4 py-2 text-sm text-slate-300 transition hover:bg-ice-900/40"
        >
          Продолжить
        </button>
      )}

      {npcs.length > 0 && (
        <section className="mb-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
            Люди здесь
          </h3>
          <ul className="space-y-2">
            {npcs.map((npc) => (
              <li
                key={npc!.id}
                className="rounded-lg border border-ice-800/40 bg-ice-900/20 p-3"
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-medium text-ice-100">{npc!.name}</span>
                  <span className="text-xs text-slate-500">{npc!.role}</span>
                </div>
                <p className="mb-2 text-sm text-slate-400">{npc!.description}</p>
                <button
                  type="button"
                  onClick={() => onTalkToNpc(npc!.id)}
                  className="text-sm text-ice-300 transition hover:text-ice-100"
                >
                  Поговорить →
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {randomNpcs.length > 0 && (
        <section className="mb-6">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-purple-400/80">
            Случайные прохожие
          </h3>
          <ul className="space-y-2">
            {randomNpcs.map((npc) => {
              const attitude = getAttitude(npc.attitude)
              return (
                <li
                  key={npc.instanceId}
                  className="rounded-lg border border-purple-800/30 bg-purple-950/20 p-3"
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-medium text-ice-100">{npc.name}</span>
                    <span className="text-xs text-slate-500">{npc.profession}</span>
                  </div>
                  <p className="mb-2 text-xs text-purple-300/80">
                    Отношение: {attitude.label}
                  </p>
                  <button
                    type="button"
                    onClick={() => onTalkToNpc(`${RANDOM_NPC_PREFIX}${npc.instanceId}`)}
                    className="text-sm text-purple-200 transition hover:text-purple-100"
                  >
                    Поговорить →
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {!activeEvent && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={onExplore}
            className="w-full rounded-lg bg-ice-800/50 px-4 py-3 text-sm font-medium text-ice-100 transition hover:bg-ice-800/70"
          >
            Осмотреться (случайное событие)
          </button>
          {canMeetMore && (
            <button
              type="button"
              onClick={onMeetRandomNpc}
              className="w-full rounded-lg border border-purple-800/50 bg-purple-950/30 px-4 py-3 text-sm font-medium text-purple-100 transition hover:bg-purple-900/40"
            >
              Встретить прохожего ({randomNpcs.length}/3)
            </button>
          )}
          {!gameState.activeCombat && (
            <button
              type="button"
              onClick={onStartRandomCombat}
              className="w-full rounded-lg border border-rose-800/50 bg-rose-950/30 px-4 py-3 text-sm font-medium text-rose-100 transition hover:bg-rose-900/40"
            >
              ⚔️ Случайный конфликт (без насилия)
            </button>
          )}
        </div>
      )}
    </article>
  )
}
