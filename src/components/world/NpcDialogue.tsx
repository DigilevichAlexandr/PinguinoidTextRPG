import { getAttitude } from '../../data/randomNpcs/attitudes'
import { getNpc } from '../../data/world'
import { getRandomNpcInstanceId, isRandomNpcId } from '../../constants/randomNpc'
import { resolveGeneratedNpc } from '../../services/randomNpcGenerator'
import type { GameState } from '../../types/game'

interface NpcDialogueProps {
  npcId: string
  gameState: GameState
  onClose: () => void
}

export function NpcDialogue({ npcId, gameState, onClose }: NpcDialogueProps) {
  if (isRandomNpcId(npcId)) {
    const instanceId = getRandomNpcInstanceId(npcId)
    const instance = gameState.randomNpcInstances.find(
      (n) => n.instanceId === instanceId,
    )
    if (!instance) return null

    const resolved = resolveGeneratedNpc(instance)
    const attitude = getAttitude(instance.attitude)

    return (
      <article className="rounded-xl border border-purple-800/40 bg-slate-900/60 p-6 backdrop-blur-sm">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-ice-100">{resolved.name}</h2>
            <p className="text-sm text-slate-500">{resolved.role}</p>
            <p className={`mt-1 text-xs ${attitude.label === 'Враждебный' ? 'text-red-400' : attitude.label === 'Дружелюбный' ? 'text-emerald-400' : 'text-slate-400'}`}>
              Отношение: {resolved.attitudeLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-slate-500 transition hover:text-slate-300"
          >
            Закрыть
          </button>
        </div>

        <p className="mb-2 text-xs italic text-slate-500">{resolved.attitudeDescription}</p>

        <p className="novel-text mb-6 text-base text-slate-300 leading-relaxed italic">
          {resolved.greeting}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-lg border border-ice-800/60 px-4 py-3 text-sm text-slate-300 transition hover:bg-ice-900/40"
        >
          Попрощаться
        </button>
      </article>
    )
  }

  const npc = getNpc(npcId)
  if (!npc) return null

  return (
    <article className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-ice-100">{npc.name}</h2>
          <p className="text-sm text-slate-500">{npc.role}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-sm text-slate-500 transition hover:text-slate-300"
        >
          Закрыть
        </button>
      </div>

      <p className="novel-text mb-6 text-base text-slate-300 leading-relaxed italic">
        {npc.greeting}
      </p>

      <button
        type="button"
        onClick={onClose}
        className="w-full rounded-lg border border-ice-800/60 px-4 py-3 text-sm text-slate-300 transition hover:bg-ice-900/40"
      >
        Попрощаться
      </button>
    </article>
  )
}
