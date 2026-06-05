import { useState } from 'react'
import { FACTION_LABELS } from '../../constants/lore'
import {
  CATEGORY_LABELS,
  encyclopediaEntries,
  factions,
  getEntriesByCategory,
  protagonist,
  worldLore,
} from '../../data/lore'
import type { EncyclopediaCategory, EncyclopediaEntry } from '../../types/lore'

const CATEGORIES: EncyclopediaCategory[] = [
  'world',
  'faction',
  'character',
  'place',
  'concept',
  'event',
]

export function EncyclopediaView() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<EncyclopediaCategory | 'all'>('all')

  const entries =
    activeCategory === 'all'
      ? encyclopediaEntries
      : getEntriesByCategory(activeCategory)

  const selected = selectedId
    ? encyclopediaEntries.find((e) => e.id === selectedId)
    : null

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm">
        <h2 className="mb-2 text-xl font-bold text-ice-100">Энциклопедия мира</h2>
        <p className="mb-3 text-sm text-slate-400 leading-relaxed">{worldLore.prehistory}</p>
        <p className="text-sm text-slate-500 leading-relaxed">{worldLore.currentState}</p>
      </header>

      <section className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-4 backdrop-blur-sm">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-ice-200">
          {protagonist.name}
        </h3>
        <p className="mb-2 text-sm text-slate-400">{protagonist.description}</p>
        <ul className="flex flex-wrap gap-2">
          {protagonist.traits.map((trait) => (
            <li
              key={trait}
              className="rounded bg-slate-800/60 px-2 py-0.5 text-xs text-slate-300"
            >
              {trait}
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {factions.map((faction) => (
          <div
            key={faction.id}
            className="rounded-xl border border-ice-800/40 bg-ice-900/30 p-4"
          >
            <h3 className="font-semibold text-ice-100">{faction.name}</h3>
            <p className="mb-1 text-xs italic text-slate-500">{faction.motto}</p>
            <p className="text-sm text-slate-400">{faction.description}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`rounded-lg px-3 py-1.5 text-xs transition ${
            activeCategory === 'all'
              ? 'bg-ice-800/60 text-ice-100'
              : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          Все
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs transition ${
              activeCategory === cat
                ? 'bg-ice-800/60 text-ice-100'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <ul className="max-h-[420px] space-y-1 overflow-y-auto rounded-xl border border-ice-800/50 bg-slate-900/60 p-3">
          {entries.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => setSelectedId(entry.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                  selectedId === entry.id
                    ? 'bg-ice-800/50 text-ice-100'
                    : 'text-slate-400 hover:bg-ice-900/40'
                }`}
              >
                <span className="block font-medium">{entry.name}</span>
                <span className="text-xs text-slate-500">
                  {CATEGORY_LABELS[entry.category]}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {selected ? (
          <EntryDetail entry={selected} />
        ) : (
          <div className="flex items-center justify-center rounded-xl border border-ice-800/50 bg-slate-900/60 p-6">
            <p className="text-sm text-slate-500">Выберите запись энциклопедии</p>
          </div>
        )}
      </div>
    </div>
  )
}

function EntryDetail({ entry }: { entry: EncyclopediaEntry }) {
  return (
    <article className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm">
      <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
        {CATEGORY_LABELS[entry.category]}
      </p>
      <h3 className="mb-4 text-xl font-bold text-ice-100">{entry.name}</h3>

      <section className="mb-4">
        <h4 className="mb-1 text-sm font-semibold text-ice-200">Описание</h4>
        <p className="text-sm text-slate-400 leading-relaxed">{entry.description}</p>
      </section>

      <section className="mb-4">
        <h4 className="mb-1 text-sm font-semibold text-ice-200">История</h4>
        <p className="text-sm text-slate-400 leading-relaxed">{entry.history}</p>
      </section>

      {entry.factionRelations.length > 0 && (
        <section>
          <h4 className="mb-2 text-sm font-semibold text-ice-200">
            Отношения с фракциями
          </h4>
          <ul className="space-y-2">
            {entry.factionRelations.map((rel) => (
              <li
                key={rel.factionId}
                className="rounded-lg border border-ice-800/40 bg-ice-900/20 px-3 py-2 text-sm"
              >
                <span className="font-medium text-ice-100">
                  {FACTION_LABELS[rel.factionId]}
                </span>
                <span className="text-slate-400"> — {rel.status}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
