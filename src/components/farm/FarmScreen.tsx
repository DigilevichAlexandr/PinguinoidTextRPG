import { SEED_PRICE } from '../../constants/farm'
import { FARM_UPGRADES } from '../../data/farm/upgrades'
import type { FarmState } from '../../types/farm'
import type { FarmWorkerType } from '../../types/farm'
import {
  getBatatPrice,
  getDemandLabel,
  getDisasterName,
  getPlotEmoji,
  getUpgradeCost,
} from '../../utils/farm'

interface FarmScreenProps {
  state: FarmState
  onPlantAll: () => void
  onWaterAll: () => void
  onHarvestAll: () => void
  onSell: (amount: number) => void
  onBuySeeds: (amount: number) => void
  onHire: (type: FarmWorkerType) => void
  onFire: (workerId: string) => void
  onUpgrade: (upgradeId: string) => void
  onEndDay: () => void
  onDismissDisaster: () => void
  onExit: () => void
  onReset: () => void
}

const HIRE_OPTIONS: { type: FarmWorkerType; label: string; cost: number }[] = [
  { type: 'zyuzya', label: 'Зюзя', cost: 8 },
  { type: 'patsavatsa', label: 'Пацаваца', cost: 20 },
  { type: 'pinguinoidikha', label: 'Пингвиноидиха', cost: 15 },
  { type: 'random', label: 'Случайный NPC', cost: 10 },
]

export function FarmScreen({
  state,
  onPlantAll,
  onWaterAll,
  onHarvestAll,
  onSell,
  onBuySeeds,
  onHire,
  onFire,
  onUpgrade,
  onEndDay,
  onDismissDisaster,
  onExit,
  onReset,
}: FarmScreenProps) {
  const price = getBatatPrice(state)

  return (
    <div
      data-testid="farm-screen"
      className="min-h-screen bg-gradient-to-b from-amber-950/30 to-slate-950 p-4 md:p-6"
    >
      <header className="mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-amber-100">🍠 Бататная ферма</h1>
          <p className="text-sm text-amber-200/70">День {state.day}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onExit}
            className="rounded-lg border border-amber-800/50 px-3 py-1.5 text-sm text-amber-200 transition hover:bg-amber-950/40"
          >
            ← В меню
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg px-3 py-1.5 text-sm text-slate-500 transition hover:text-slate-300"
          >
            Сброс
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          {/* Экономика */}
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Зубры" value={`${state.money}`} />
            <StatCard label="Бататы" value={`${state.batatStock}`} />
            <StatCard label="Семена" value={`${state.seeds}`} />
            <StatCard
              label="Спрос"
              value={`${state.demand}%`}
              hint={getDemandLabel(state.demandTrend)}
            />
          </section>

          <p className="text-center text-sm text-amber-300/80">
            Цена батата: <strong>{price} зубр.</strong> · Заработано всего: {state.totalEarned} зубр.
          </p>

          {/* Грядки */}
          <section className="rounded-xl border border-amber-800/40 bg-slate-900/60 p-5">
            <h2 className="mb-4 text-lg font-semibold text-amber-100">Грядки</h2>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {state.plots.map((plot, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center rounded-lg border border-amber-900/30 bg-amber-950/20 p-3"
                  title={`Вода: ${plot.water}% · Рост: ${plot.growth}%`}
                >
                  <span className="text-3xl">{getPlotEmoji(plot)}</span>
                  <span className="mt-1 text-xs text-slate-500">#{i + 1}</span>
                  {plot.status !== 'empty' && (
                    <div className="mt-1 w-full">
                      <div className="h-1 rounded-full bg-slate-800">
                        <div
                          className="h-1 rounded-full bg-sky-500"
                          style={{ width: `${plot.water}%` }}
                        />
                      </div>
                      <div className="mt-0.5 h-1 rounded-full bg-slate-800">
                        <div
                          className="h-1 rounded-full bg-emerald-500"
                          style={{ width: `${plot.growth}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <ActionBtn onClick={onPlantAll} label="🌱 Посадить всё" />
              <ActionBtn onClick={onWaterAll} label="💧 Полить всё" />
              <ActionBtn onClick={onHarvestAll} label="🍠 Собрать урожай" />
              <ActionBtn onClick={onEndDay} label="🌙 Конец дня" accent />
            </div>
          </section>

          {/* Торговля */}
          <section className="rounded-xl border border-amber-800/40 bg-slate-900/60 p-5">
            <h2 className="mb-3 text-lg font-semibold text-amber-100">Торговля</h2>
            <div className="flex flex-wrap gap-2">
              <ActionBtn
                onClick={() => onSell(1)}
                label={`Продать 1 (${price} зубр.)`}
                disabled={state.batatStock < 1}
              />
              <ActionBtn
                onClick={() => onSell(state.batatStock)}
                label={`Продать всё (${state.batatStock})`}
                disabled={state.batatStock < 1}
              />
              <ActionBtn
                onClick={() => onBuySeeds(5)}
                label={`Купить 5 семян (${5 * SEED_PRICE} зубр.)`}
                disabled={state.money < 5 * SEED_PRICE}
              />
            </div>
          </section>

          {/* Работники */}
          <section className="rounded-xl border border-amber-800/40 bg-slate-900/60 p-5">
            <h2 className="mb-3 text-lg font-semibold text-amber-100">Работники</h2>
            {state.workers.length === 0 ? (
              <p className="mb-3 text-sm text-slate-500">Никого нет. Наймите помощников!</p>
            ) : (
              <ul className="mb-3 space-y-2">
                {state.workers.map((w) => (
                  <li
                    key={w.id}
                    className="flex items-center justify-between rounded-lg border border-slate-800/50 bg-slate-900/40 px-3 py-2"
                  >
                    <div>
                      <p className="font-medium text-amber-100">{w.name}</p>
                      <p className="text-xs text-slate-500">
                        {w.salary} зубр./день · 🌱{w.plantSkill} 💧{w.waterSkill} 🍠{w.harvestSkill}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onFire(w.id)}
                      className="text-xs text-red-400 hover:text-red-300"
                    >
                      Уволить
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2">
              {HIRE_OPTIONS.map((opt) => (
                <ActionBtn
                  key={opt.type}
                  onClick={() => onHire(opt.type)}
                  label={`+ ${opt.label} (${opt.cost} зубр.)`}
                  disabled={state.money < opt.cost}
                />
              ))}
            </div>
          </section>

          {/* Улучшения */}
          <section className="rounded-xl border border-amber-800/40 bg-slate-900/60 p-5">
            <h2 className="mb-3 text-lg font-semibold text-amber-100">Улучшения фермы</h2>
            <ul className="space-y-2">
              {FARM_UPGRADES.map((upg) => {
                const level = state.upgradeLevels[upg.id] ?? 0
                const cost = getUpgradeCost(upg.id, level)
                const maxed = level >= upg.maxLevel
                return (
                  <li
                    key={upg.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-800/50 bg-slate-900/40 px-3 py-2"
                  >
                    <div>
                      <p className="text-sm font-medium text-amber-100">
                        {upg.name}{' '}
                        <span className="text-slate-500">
                          ур. {level}/{upg.maxLevel}
                        </span>
                      </p>
                      <p className="text-xs text-slate-500">{upg.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpgrade(upg.id)}
                      disabled={maxed || state.money < cost}
                      className="shrink-0 rounded-lg border border-amber-800/50 px-3 py-1.5 text-xs text-amber-200 transition hover:bg-amber-950/40 disabled:opacity-40"
                    >
                      {maxed ? 'Макс.' : `${cost} зубр.`}
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>

        {/* Журнал */}
        <aside className="rounded-xl border border-amber-800/40 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-amber-400/80">
            Журнал фермы
          </h2>
          <ul className="max-h-[70vh] space-y-2 overflow-y-auto">
            {state.eventLog.map((entry, i) => (
              <li key={i} className="text-sm leading-relaxed text-slate-400">
                {entry}
              </li>
            ))}
          </ul>
        </aside>
      </main>

      {state.activeDisaster && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="max-w-md rounded-xl border border-amber-700/50 bg-slate-900 p-6 shadow-2xl">
            <h3 className="mb-2 text-xl font-bold text-amber-100">
              {getDisasterName(state.activeDisaster.disasterId)}
            </h3>
            <p className="mb-4 text-slate-300">{state.activeDisaster.message}</p>
            <button
              type="button"
              onClick={onDismissDisaster}
              className="w-full rounded-lg bg-amber-900/50 px-4 py-2 text-amber-100 transition hover:bg-amber-900/70"
            >
              Понятно
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="rounded-lg border border-amber-800/30 bg-amber-950/20 px-3 py-2 text-center">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-lg font-bold text-amber-100">{value}</p>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

function ActionBtn({
  onClick,
  label,
  disabled,
  accent,
}: {
  onClick: () => void
  label: string
  disabled?: boolean
  accent?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
        accent
          ? 'bg-amber-700/60 text-amber-50 hover:bg-amber-700/80'
          : 'border border-amber-800/50 bg-amber-950/30 text-amber-100 hover:bg-amber-950/50'
      }`}
    >
      {label}
    </button>
  )
}
