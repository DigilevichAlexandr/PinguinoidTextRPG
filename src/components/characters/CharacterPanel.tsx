import { useState } from 'react'
import { MAX_COMPANIONS } from '../../constants/characters'
import { getAllCharacters, getCharacter, getFactionLabel } from '../../data/characters'
import type { RelationshipAction } from '../../types/character'
import type { GameState } from '../../types/game'
import {
  canRecruitCompanion,
  getRelationStatus,
} from '../../utils/relationships'

interface CharacterPanelProps {
  gameState: GameState
  onRelationshipAction: (characterId: string, action: RelationshipAction) => void
  onRecruitCompanion: (characterId: string) => void
  onDismissCompanion: (characterId: string) => void
  onStartScene: (sceneId: string) => void
}

const ACTION_LABELS: Record<RelationshipAction, { label: string; hint: string }> = {
  befriend: { label: 'Подружиться', hint: '+15 к отношениям, +настроение' },
  argue: { label: 'Поссориться', hint: '−20 к отношениям, −настроение' },
  help: { label: 'Помочь', hint: '+25 к отношениям, −10 денег' },
  betray: { label: 'Предать', hint: '−50 к отношениям, −репутация' },
}

const STORY_LINKS: Record<string, { sceneId: string; label: string; minRelation: number }> = {
  'young-dima': { sceneId: 'dima-trust', label: 'Поговорить о доверии', minRelation: 15 },
  'veteran-mark': { sceneId: 'mark-advice', label: 'Спросить совета', minRelation: 20 },
  'scientist-female': { sceneId: 'scientist-offer', label: 'Предложение о расследовании', minRelation: 25 },
  'lenya-hero': { sceneId: 'lenya-inspiration', label: 'Слушать речь героя', minRelation: 10 },
  'sheep-zyuzya': { sceneId: 'zyuzya-comfort', label: 'Утешение Зюзи', minRelation: 5 },
}

export function CharacterPanel({
  gameState,
  onRelationshipAction,
  onRecruitCompanion,
  onDismissCompanion,
  onStartScene,
}: CharacterPanelProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const characters = getAllCharacters().filter((c) => !c.isPlayable)
  const selected = selectedId ? getCharacter(selectedId) : null
  const rel = selectedId ? gameState.relationships[selectedId] : null
  const status = rel ? getRelationStatus(rel.level) : null
  const isCompanion = selectedId ? gameState.companions.includes(selectedId) : false
  const canRecruit = selectedId
    ? canRecruitCompanion(gameState.relationships, selectedId)
    : false
  const storyLink = selectedId ? STORY_LINKS[selectedId] : null

  const hero = getCharacter('pinguinoid')

  return (
    <div className="space-y-4">
      {hero && (
        <div className="flex items-center gap-4 rounded-xl border border-ice-600/40 bg-ice-950/40 p-4">
          <img
            src={hero.portrait}
            alt={hero.name}
            className="h-16 w-16 rounded-xl bg-slate-800"
          />
          <div>
            <p className="text-xs uppercase tracking-wider text-ice-400">Герой</p>
            <h3 className="text-lg font-bold text-ice-100">{hero.name}</h3>
            <p className="text-sm text-slate-400">{hero.description.slice(0, 120)}…</p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-4">
        <h2 className="mb-1 text-xl font-bold text-ice-100">Персонажи</h2>
        <p className="text-sm text-slate-400">
          Отношения влияют на сюжет. Спутники помогают в событиях и путешествиях.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Спутники: {gameState.companions.length}/{MAX_COMPANIONS}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {characters.map((char) => {
          const charRel = gameState.relationships[char.id]
          const charStatus = charRel ? getRelationStatus(charRel.level) : null
          const active = selectedId === char.id
          const companion = gameState.companions.includes(char.id)

          if (!charRel?.met) {
            return (
              <button
                key={char.id}
                type="button"
                disabled
                className="flex items-center gap-3 rounded-xl border border-slate-800/50 bg-slate-900/30 p-3 opacity-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-800 text-xl">
                  ?
                </div>
                <div className="text-left">
                  <p className="font-medium text-slate-500">Неизвестный</p>
                  <p className="text-xs text-slate-600">Встретите в сюжете</p>
                </div>
              </button>
            )
          }

          return (
            <button
              key={char.id}
              type="button"
              data-testid={`character-card-${char.id}`}
              onClick={() => setSelectedId(char.id)}
              className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                active
                  ? 'border-ice-400/50 bg-ice-900/40'
                  : 'border-ice-800/40 bg-slate-900/40 hover:border-ice-600/40'
              }`}
            >
              <img
                src={char.portrait}
                alt={char.name}
                className="h-12 w-12 rounded-lg bg-slate-800"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ice-100">
                  {char.name}
                  {companion && <span className="ml-1 text-sky-400">★</span>}
                </p>
                <p className={`text-xs ${charStatus?.color ?? 'text-slate-400'}`}>
                  {charStatus?.label} · {charRel.level}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {selected && rel && status && (
        <article className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6">
          <div className="mb-4 flex items-start gap-4">
            <img
              src={selected.portrait}
              alt={selected.name}
              className="h-20 w-20 rounded-xl bg-slate-800"
            />
            <div>
              <h3 className="text-lg font-bold text-ice-100">{selected.name}</h3>
              <p className="text-sm text-slate-400">{getFactionLabel(selected.faction)}</p>
              <p className={`mt-1 text-sm font-medium ${status.color}`}>
                {status.label} ({rel.level})
              </p>
              {rel.betrayed && (
                <p className="mt-1 text-xs text-red-400">Вы предали этого персонажа</p>
              )}
            </div>
          </div>

          <p className="mb-4 text-sm leading-relaxed text-slate-300">
            {selected.description}
          </p>
          <p className="mb-4 text-sm italic text-slate-500">«{selected.defaultAttitude}»</p>

          <div className="mb-4">
            <p className="mb-2 text-xs uppercase tracking-wider text-slate-500">
              Способности
            </p>
            <ul className="space-y-2">
              {selected.abilities.map((ability) => (
                <li
                  key={ability.id}
                  className="rounded-lg border border-slate-800/50 bg-slate-900/50 px-3 py-2"
                >
                  <p className="text-sm font-medium text-ice-200">{ability.name}</p>
                  <p className="text-xs text-slate-400">{ability.description}</p>
                </li>
              ))}
            </ul>
          </div>

          {storyLink && rel.level >= storyLink.minRelation && !rel.betrayed && (
            <button
              type="button"
              data-testid={`character-scene-${selectedId}`}
              onClick={() => onStartScene(storyLink.sceneId)}
              className="mb-4 w-full rounded-lg border border-purple-800/50 bg-purple-950/30 px-4 py-2 text-sm text-purple-200 transition hover:bg-purple-900/40"
            >
              📖 {storyLink.label}
            </button>
          )}

          <div className="mb-4 grid grid-cols-2 gap-2">
            {(Object.keys(ACTION_LABELS) as RelationshipAction[]).map((action) => (
              <button
                key={action}
                type="button"
                onClick={() => onRelationshipAction(selected.id, action)}
                title={ACTION_LABELS[action].hint}
                className={`rounded-lg border px-3 py-2 text-sm transition ${
                  action === 'betray'
                    ? 'border-red-900/50 text-red-300 hover:bg-red-950/40'
                    : 'border-ice-800/50 text-slate-200 hover:bg-ice-900/40'
                }`}
              >
                {ACTION_LABELS[action].label}
              </button>
            ))}
          </div>

          {selected.canCompanion && (
            <div className="border-t border-slate-800/50 pt-4">
              {isCompanion ? (
                <button
                  type="button"
                  onClick={() => onDismissCompanion(selected.id)}
                  className="w-full rounded-lg border border-amber-800/50 px-4 py-2 text-sm text-amber-200 transition hover:bg-amber-950/30"
                >
                  Отпустить из спутников
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onRecruitCompanion(selected.id)}
                  disabled={!canRecruit || gameState.companions.length >= MAX_COMPANIONS}
                  className="w-full rounded-lg border border-sky-800/50 px-4 py-2 text-sm text-sky-200 transition hover:bg-sky-950/30 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {canRecruit
                    ? 'Взять в спутники'
                    : `Нужно ${selected.companionMinRelation}+ отношений`}
                </button>
              )}
            </div>
          )}
        </article>
      )}
    </div>
  )
}
