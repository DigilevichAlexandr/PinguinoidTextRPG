import { useState } from 'react'
import { WORLD_DISPLAY_NAME } from '../../constants/lore'
import { worldLore } from '../../data/lore'
import { EncyclopediaView } from '../lore/EncyclopediaView'

interface StartScreenProps {
  canContinue: boolean
  canContinueFarm: boolean
  onNewGame: () => void
  onContinue: () => void
  onNewFarm: () => void
  onContinueFarm: () => void
  canContinueBusiness: boolean
  onNewBusiness: () => void
  onContinueBusiness: () => void
}

export function StartScreen({
  canContinue,
  canContinueFarm,
  onNewGame,
  onContinue,
  onNewFarm,
  onContinueFarm,
  canContinueBusiness,
  onNewBusiness,
  onContinueBusiness,
}: StartScreenProps) {
  const [showLore, setShowLore] = useState(false)

  if (showLore) {
    return (
      <div className="min-h-screen p-4 md:p-6">
        <header className="mx-auto mb-6 flex max-w-5xl items-center justify-between">
          <h1 className="text-lg font-semibold text-ice-200">{WORLD_DISPLAY_NAME}</h1>
          <button
            type="button"
            onClick={() => setShowLore(false)}
            className="text-sm text-slate-500 transition hover:text-slate-300"
          >
            ← Назад
          </button>
        </header>
        <main className="mx-auto max-w-5xl">
          <EncyclopediaView />
        </main>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-lg text-center">
        <img
          src="/penguin.svg"
          alt="Пингвиноид"
          className="mx-auto mb-6 h-24 w-24"
        />
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-ice-100">
          Пингвиноид
        </h1>
        <p className="mb-2 text-lg text-ice-200">{WORLD_DISPLAY_NAME}</p>
        <p className="mb-4 text-sm text-slate-400 leading-relaxed">
          {worldLore.era}. Последняя работа в мире — мусорщик.
          <br />
          Вы — искусственно созданный пингвин, способный влиять на реальность.
        </p>
        <p className="mb-8 text-xs text-slate-500 leading-relaxed">
          Комплекс, Мировая Корпорация и Союз Мусорщиков ждут ваших решений.
          <br />
          Юмор, мистика, батат и нелепые приключения.
        </p>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            data-testid="start-new-game"
            onClick={onNewGame}
            className="rounded-lg bg-ice-800 px-6 py-3 font-semibold text-white transition hover:bg-ice-800/80 active:scale-[0.98]"
          >
            Новая игра
          </button>
          {canContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="rounded-lg border border-ice-800/60 px-6 py-3 font-semibold text-ice-200 transition hover:bg-ice-900/40 active:scale-[0.98]"
            >
              Продолжить
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowLore(true)}
            className="rounded-lg border border-purple-800/40 px-6 py-3 text-sm font-medium text-purple-200 transition hover:bg-purple-950/30"
          >
            Энциклопедия мира
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-emerald-800/40 bg-emerald-950/20 p-4">
          <h2 className="mb-1 text-lg font-semibold text-emerald-100">🏢 Бизнес-симулятор</h2>
          <p className="mb-3 text-xs text-slate-400">
            Откройте ферму, бар, Ай-Бататы, доставку и космический экспорт. Следите за налогами и
            Мистером Морковкой.
          </p>
          <div className="mb-4 flex flex-col gap-2">
            <button
              type="button"
              data-testid="start-new-business"
              onClick={onNewBusiness}
              className="rounded-lg bg-emerald-800/60 px-4 py-2 text-sm font-medium text-emerald-50 transition hover:bg-emerald-800/80"
            >
              Новый бизнес
            </button>
            {canContinueBusiness && (
              <button
                type="button"
                onClick={onContinueBusiness}
                className="rounded-lg border border-emerald-800/50 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-950/40"
              >
                Продолжить бизнес
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-amber-800/40 bg-amber-950/20 p-4">
          <h2 className="mb-1 text-lg font-semibold text-amber-100">🍠 Бататная ферма</h2>
          <p className="mb-3 text-xs text-slate-400">
            Отдельный режим: сажайте бататы, торгуйте, нанимайте Зюзю и переживайте катастрофы.
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              data-testid="start-new-farm"
              onClick={onNewFarm}
              className="rounded-lg bg-amber-800/60 px-4 py-2 text-sm font-medium text-amber-50 transition hover:bg-amber-800/80"
            >
              Новая ферма
            </button>
            {canContinueFarm && (
              <button
                type="button"
                onClick={onContinueFarm}
                className="rounded-lg border border-amber-800/50 px-4 py-2 text-sm text-amber-200 transition hover:bg-amber-950/40"
              >
                Продолжить ферму
              </button>
            )}
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-500">
          Сохранения хранятся в LocalStorage браузера
        </p>
      </div>
    </div>
  )
}
