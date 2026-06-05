import { getAvailableAbilities } from '../../data/combat'
import type { GameState } from '../../types/game'
import type { UnconventionalActionId } from '../../types/combat'
import { getUnconventionalActions, getWinTypeLabel } from '../../utils/combat'

interface CombatViewProps {
  gameState: GameState
  onUseAbility: (abilityId: string) => void
  onUnconventional: (actionId: UnconventionalActionId) => void
  onClose: () => void
}

export function CombatView({
  gameState,
  onUseAbility,
  onUnconventional,
  onClose,
}: CombatViewProps) {
  const combat = gameState.activeCombat
  if (!combat) return null

  const abilities = getAvailableAbilities(gameState.companions)
  const actions = getUnconventionalActions()
  const isOver = combat.status !== 'active'

  const formLabel =
    combat.form === 'beast'
      ? '🐾 Зверь'
      : combat.form === 'human'
        ? '👤 Человек'
        : '🐧 Пингвиноид'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <article className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-rose-800/50 bg-slate-900 shadow-2xl">
        <header className="border-b border-rose-900/40 px-6 py-4">
          <p className="text-xs uppercase tracking-wider text-rose-400/80">
            Нестандартный конфликт · ход {combat.turn}
          </p>
          <h2 className="text-xl font-bold text-rose-100">{combat.enemyName}</h2>
          <p className="text-sm text-slate-400">{combat.enemyDescription}</p>
          <p className="mt-1 text-xs text-slate-500">Форма: {formLabel}</p>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-rose-900/30 bg-rose-950/20 p-3">
              <p className="text-xs text-slate-500">Напряжение врага</p>
              <p className="text-lg font-bold text-rose-200">{combat.tension}%</p>
              <div className="mt-1 h-2 rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-rose-500 transition-all"
                  style={{ width: `${combat.tension}%` }}
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">Цель: снизить до 0</p>
            </div>
            <div className="rounded-lg border border-sky-900/30 bg-sky-950/20 p-3">
              <p className="text-xs text-slate-500">Ваша выдержка</p>
              <p className="text-lg font-bold text-sky-200">{combat.playerResolve}%</p>
              <div className="mt-1 h-2 rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-sky-500 transition-all"
                  style={{ width: `${combat.playerResolve}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mb-4 max-h-40 overflow-y-auto rounded-lg border border-slate-800/50 bg-slate-950/50 p-3">
            {combat.log.map((line, i) => (
              <p key={i} className="mb-1 text-sm leading-relaxed text-slate-300 last:mb-0">
                {line}
              </p>
            ))}
          </div>

          {isOver ? (
            <div className="rounded-lg border border-emerald-800/40 bg-emerald-950/30 p-4 text-center">
              <p className="text-lg font-bold text-emerald-200">
                {combat.status === 'won' && `Победа: ${getWinTypeLabel(combat.winType)}`}
                {combat.status === 'escaped' && 'Вы сбежали — тоже победа'}
                {combat.status === 'lost' && 'Отступление'}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {combat.status !== 'lost'
                  ? 'Никто не погиб. Грустноград одобряет.'
                  : 'Иногда лучше вернуться с пельменями.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 w-full rounded-lg bg-emerald-900/50 px-4 py-2 text-sm text-emerald-100 transition hover:bg-emerald-900/70"
              >
                Продолжить
              </button>
            </div>
          ) : (
            <>
              <section className="mb-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Способности
                </h3>
                <ul className="space-y-2">
                  {abilities.map((ability) => (
                    <li key={ability.id}>
                      <button
                        type="button"
                        onClick={() => onUseAbility(ability.id)}
                        className="w-full rounded-lg border border-rose-800/40 bg-rose-950/20 px-4 py-3 text-left transition hover:bg-rose-950/40"
                      >
                        <span className="font-medium text-rose-100">{ability.name}</span>
                        <span className="ml-2 text-xs text-slate-500">
                          {ability.owner === 'pinguinoid'
                            ? 'Пингвиноид'
                            : ability.owner === 'lenya-hero'
                              ? 'Лёня'
                              : ability.owner === 'veteran-mark'
                                ? 'Марк'
                                : 'Дима'}
                        </span>
                        <p className="mt-1 text-xs text-slate-400">{ability.description}</p>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Нестандартные действия
                </h3>
                <div className="flex flex-wrap gap-2">
                  {actions.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => onUnconventional(action.id)}
                      className="rounded-lg border border-slate-700/50 bg-slate-800/40 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-800/70"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </article>
    </div>
  )
}
