import { getCharacter } from '../../data/characters'

interface CompanionsBarProps {
  companionIds: string[]
}

export function CompanionsBar({ companionIds }: CompanionsBarProps) {
  if (companionIds.length === 0) return null

  return (
    <div className="rounded-xl border border-sky-800/40 bg-sky-950/30 px-4 py-3">
      <p className="mb-2 text-xs uppercase tracking-wider text-sky-400/80">
        Спутники
      </p>
      <div className="flex flex-wrap gap-3">
        {companionIds.map((id) => {
          const char = getCharacter(id)
          if (!char) return null
          return (
            <div
              key={id}
              className="flex items-center gap-2 rounded-lg border border-sky-800/30 bg-slate-900/50 px-2 py-1.5"
              title={char.abilities.map((a) => a.name).join(', ')}
            >
              <img
                src={char.portrait}
                alt={char.name}
                className="h-8 w-8 rounded-md bg-slate-800"
              />
              <span className="text-sm text-sky-100">{char.name}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
