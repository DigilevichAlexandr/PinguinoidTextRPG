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
      <div className="min-h-screen bg-frost-950 p-4 md:p-6">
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-frost-950 via-slate-950 to-frost-950 px-4 py-10">
      <div className="w-full max-w-md text-center">
        {/* Шапка */}
        <img
          src="/penguin.svg"
          alt="Пингвиноид"
          className="mx-auto mb-5 h-20 w-20 drop-shadow-lg"
        />
        <h1 className="mb-1 text-4xl font-bold tracking-tight text-white">
          Пингвиноид
        </h1>
        <p className="mb-5 text-lg font-medium text-ice-200">{WORLD_DISPLAY_NAME}</p>

        <p className="mb-3 text-sm leading-relaxed text-slate-300">
          {worldLore.era}. Последняя работа в мире — мусорщик.
          <br />
          Вы — искусственно созданный пингвин, способный влиять на реальность.
        </p>
        <p className="mb-8 text-sm leading-relaxed text-slate-400">
          Помогите Пингвиноиду и Силе Мусорщика спасти этот мир!
          <br />
          Стань героем, богом или просто мусорщиком.
        </p>

        {/* Основные кнопки */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            data-testid="start-new-game"
            onClick={onNewGame}
            className="rounded-xl bg-sky-700 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:bg-sky-600 active:scale-[0.98]"
          >
            Новая игра
          </button>
          {canContinue && (
            <button
              type="button"
              onClick={onContinue}
              className="rounded-xl border border-sky-800/60 bg-sky-950/30 px-6 py-3 font-semibold text-ice-100 transition hover:bg-sky-900/40 active:scale-[0.98]"
            >
              Продолжить
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowLore(true)}
            className="rounded-xl border border-slate-700/80 bg-slate-900/50 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800/50"
          >
            Энциклопедия мира
          </button>
        </div>

        {/* Бизнес-симулятор */}
        <div className="mt-8 rounded-2xl border border-emerald-800/50 bg-emerald-950/25 p-5 text-left shadow-inner">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-emerald-100">
            <span aria-hidden>📖</span>
            Бизнес-симулятор
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-slate-400">
            Откройте свой бизнес. 5 типов бизнеса, наймите до 7 рабочих. Следите за налогами и
            Мистером Морковкой.
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              data-testid="start-new-business"
              onClick={onNewBusiness}
              className="w-full rounded-xl bg-emerald-700/80 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 active:scale-[0.99]"
            >
              Новый бизнес
            </button>
            {canContinueBusiness && (
              <button
                type="button"
                onClick={onContinueBusiness}
                className="w-full rounded-xl border border-emerald-700/50 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-950/50"
              >
                Продолжить бизнес
              </button>
            )}
          </div>
        </div>

        {/* Бататная ферма */}
        <div className="mt-4 rounded-2xl border border-amber-800/50 bg-amber-950/20 p-5 text-left shadow-inner">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold text-amber-100">
            <span aria-hidden>🍠</span>
            Бататная ферма
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-slate-400">
            Отдельный режим: сажайте бататы, торгуйте, нанимайте Зюзю и переживайте катастрофы.
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              data-testid="start-new-farm"
              onClick={onNewFarm}
              className="w-full rounded-xl bg-amber-700/80 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-600 active:scale-[0.99]"
            >
              Новая ферма
            </button>
            {canContinueFarm && (
              <button
                type="button"
                onClick={onContinueFarm}
                className="w-full rounded-xl border border-amber-700/50 px-4 py-2 text-sm text-amber-200 transition hover:bg-amber-950/50"
              >
                Продолжить ферму
              </button>
            )}
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-600">
          Сохранения хранятся в LocalStorage браузера
        </p>
      </div>
    </div>
  )
}
