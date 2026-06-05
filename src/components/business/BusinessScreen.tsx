import { TAX_RATE } from '../../constants/business'
import { BUSINESS_DEFINITIONS } from '../../data/business/businesses'
import { MR_CARROT_NAME } from '../../data/business/carrot'
import type { BusinessState } from '../../types/business'
import type { BusinessTypeId } from '../../types/business'
import {
  calcBusinessIncome,
  calcDailyIncome,
  calcDailyUpkeep,
  calcSalaries,
  calcUpgradeCost,
  getThreatLabel,
} from '../../utils/business'

interface BusinessScreenProps {
  state: BusinessState
  onOpenBusiness: (id: BusinessTypeId) => void
  onHire: () => void
  onFire: (workerId: string) => void
  onAssign: (workerId: string, businessId: BusinessTypeId | null) => void
  onEndDay: () => void
  onDefend: () => void
  onDismissSabotage: () => void
  onExit: () => void
  onReset: () => void
}

export function BusinessScreen({
  state,
  onOpenBusiness,
  onHire,
  onFire,
  onAssign,
  onEndDay,
  onDefend,
  onDismissSabotage,
  onExit,
  onReset,
}: BusinessScreenProps) {
  const projectedIncome = calcDailyIncome(state)
  const projectedUpkeep = calcDailyUpkeep(state)
  const projectedSalaries = calcSalaries(state)
  const projectedNet = projectedIncome - projectedUpkeep - projectedSalaries

  return (
    <div
      data-testid="business-screen"
      className="min-h-screen bg-gradient-to-b from-emerald-950/20 to-slate-950 p-4 md:p-6"
    >
      <header className="mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-emerald-100">🏢 Бизнес-симулятор</h1>
          <p className="text-sm text-emerald-200/60">День {state.day} · Империя батата</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onExit}
            className="rounded-lg border border-emerald-800/50 px-3 py-1.5 text-sm text-emerald-200 transition hover:bg-emerald-950/40"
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

      <main className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_280px]">
        <div className="space-y-6">
          {/* Финансы */}
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card label="Капитал" value={`${state.money} зубр.`} />
            <Card label="Доход/день" value={`+${projectedIncome}`} positive />
            <Card label="Расход/день" value={`−${projectedUpkeep + projectedSalaries}`} />
            <Card
              label="Чистая прибыль"
              value={`${projectedNet >= 0 ? '+' : ''}${projectedNet}`}
              positive={projectedNet >= 0}
            />
          </section>

          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span>📈 Всего заработано: {state.totalProfit} зубр.</span>
            <span>🏛️ Налоги уплачено: {state.totalTaxPaid} зубр. ({Math.round(TAX_RATE * 100)}%)</span>
            <span>⭐ Репутация: {state.reputation}%</span>
          </div>

          {/* Мистер Морковка */}
          <section className="rounded-xl border border-orange-800/50 bg-orange-950/20 p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-orange-200">🥕 {MR_CARROT_NAME}</h2>
              <span className="text-sm text-orange-300/80">
                Угроза: {getThreatLabel(state.carrotThreat)} ({state.carrotThreat}%)
              </span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-orange-500 transition-all"
                style={{ width: `${state.carrotThreat}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Атак на бизнес: {state.carrotActionsCount}. Чем больше филиалов — тем чаще саботаж.
            </p>
          </section>

          {/* Бизнесы */}
          <section className="rounded-xl border border-emerald-800/40 bg-slate-900/60 p-5">
            <h2 className="mb-4 text-lg font-semibold text-emerald-100">Ваши бизнесы</h2>
            <ul className="space-y-3">
              {BUSINESS_DEFINITIONS.map((biz) => {
                const unit = state.businesses[biz.id]
                const cost = calcUpgradeCost(biz.id, unit.level)
                const income = calcBusinessIncome(state, biz.id, unit)
                const maxed = unit.level >= biz.maxLevel
                const isClosed = unit.level === 0

                return (
                  <li
                    key={biz.id}
                    className="rounded-lg border border-slate-800/50 bg-slate-900/40 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-emerald-100">
                          {biz.emoji} {biz.name}{' '}
                          <span className="text-slate-500">
                            {isClosed ? 'закрыт' : `ур. ${unit.level}/${biz.maxLevel}`}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500">{biz.description}</p>
                        {!isClosed && (
                          <p className="mt-1 text-xs text-emerald-400/80">
                            Доход: +{income}/день · Расход: −{biz.dailyUpkeep * unit.level}/день ·
                            Работники: {unit.assignedWorkers}/{biz.workersPerLevel * unit.level}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenBusiness(biz.id)}
                        disabled={maxed || state.money < cost}
                        className="shrink-0 rounded-lg border border-emerald-700/50 px-3 py-1.5 text-sm text-emerald-200 transition hover:bg-emerald-950/40 disabled:opacity-40"
                      >
                        {maxed ? 'Макс.' : isClosed ? `Открыть (${cost})` : `Улучшить (${cost})`}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* Работники */}
          <section className="rounded-xl border border-emerald-800/40 bg-slate-900/60 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-emerald-100">Работники</h2>
              <button
                type="button"
                onClick={onHire}
                className="rounded-lg border border-emerald-700/50 px-3 py-1.5 text-sm text-emerald-200 transition hover:bg-emerald-950/40"
              >
                + Нанять (25 зубр.)
              </button>
            </div>
            {state.workers.length === 0 ? (
              <p className="text-sm text-slate-500">Нет работников. Нанимайте для роста дохода!</p>
            ) : (
              <ul className="space-y-2">
                {state.workers.map((w) => (
                  <li
                    key={w.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800/50 px-3 py-2"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-200">{w.name}</p>
                      <p className="text-xs text-slate-500">
                        {w.salary} зубр./день · навык {w.skill}
                        {w.assignedTo ? ` · ${BUSINESS_DEFINITIONS.find((b) => b.id === w.assignedTo)?.name}` : ' · резерв'}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <select
                        value={w.assignedTo ?? ''}
                        onChange={(e) =>
                          onAssign(w.id, (e.target.value || null) as BusinessTypeId | null)
                        }
                        className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-300"
                      >
                        <option value="">Резерв</option>
                        {BUSINESS_DEFINITIONS.filter((b) => state.businesses[b.id].level > 0).map(
                          (b) => (
                            <option key={b.id} value={b.id}>
                              {b.name}
                            </option>
                          ),
                        )}
                      </select>
                      <button
                        type="button"
                        onClick={() => onFire(w.id)}
                        className="text-xs text-red-400 hover:text-red-300"
                      >
                        Уволить
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Зарплаты: −{projectedSalaries} зубр./день
            </p>
          </section>

          <button
            type="button"
            onClick={onEndDay}
            className="w-full rounded-lg bg-emerald-800/60 px-4 py-3 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-800/80"
          >
            🌙 Конец дня (доходы, расходы, налоги, Морковка)
          </button>
        </div>

        {/* Журнал */}
        <aside className="rounded-xl border border-emerald-800/40 bg-slate-900/60 p-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-400/80">
            Деловой журнал
          </h2>
          <ul className="max-h-[75vh] space-y-2 overflow-y-auto">
            {state.eventLog.map((e, i) => (
              <li key={i} className="text-sm leading-relaxed text-slate-400">
                {e}
              </li>
            ))}
          </ul>
        </aside>
      </main>

      {state.activeSabotage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-w-md rounded-xl border border-orange-700/50 bg-slate-900 p-6 shadow-2xl">
            <p className="mb-1 text-xs uppercase tracking-wider text-orange-400">
              Саботаж · осталось {state.activeSabotage.daysLeft} дн.
            </p>
            <h3 className="mb-2 text-xl font-bold text-orange-100">
              🥕 {MR_CARROT_NAME} атакует!
            </h3>
            <p className="mb-4 text-slate-300">{state.activeSabotage.message}</p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={onDefend}
                className="w-full rounded-lg bg-orange-900/50 px-4 py-2 text-orange-100 transition hover:bg-orange-900/70"
              >
                🛡️ Отбить атаку (40 зубр.)
              </button>
              <button
                type="button"
                onClick={onDismissSabotage}
                className="w-full rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-400 transition hover:bg-slate-800/50"
              >
                Терпеть ({state.activeSabotage.daysLeft} дн.)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Card({
  label,
  value,
  positive,
}: {
  label: string
  value: string
  positive?: boolean
}) {
  return (
    <div className="rounded-lg border border-emerald-800/30 bg-emerald-950/20 px-3 py-2 text-center">
      <p className="text-xs text-slate-500">{label}</p>
      <p
        className={`text-lg font-bold ${
          positive === undefined
            ? 'text-emerald-100'
            : positive
              ? 'text-emerald-300'
              : 'text-red-300'
        }`}
      >
        {value}
      </p>
    </div>
  )
}
