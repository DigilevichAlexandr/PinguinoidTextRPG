import { getVacancy, vacancies } from '../../data/jobs'
import type { CharacterStats } from '../../types/game'
import {
  calculateSuccessChance,
  formatRequirements,
  meetsJobRequirements,
} from '../../utils/interview'

interface JobBoardProps {
  stats: CharacterStats
  employedJobId: string | null
  appliedJobIds: string[]
  rejectedJobIds: string[]
  companionInterviewBonus?: number
  onApply: (jobId: string) => void
}

export function JobBoard({
  stats,
  employedJobId,
  appliedJobIds,
  rejectedJobIds,
  companionInterviewBonus = 0,
  onApply,
}: JobBoardProps) {
  const employed = employedJobId ? getVacancy(employedJobId) : null

  return (
    <div className="space-y-4">
      <header className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm">
        <h2 className="mb-2 text-xl font-bold text-ice-100">Работа.лед — Грустноград</h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          {employed
            ? `Вы работаете: ${employed.title} в «${employed.company}». Зарплата: ${employed.salary} зубр.`
            : 'Выберите вакансию и пройдите собеседование. Успех зависит от репутации, настроения, здоровья, голода и удачи.'}
        </p>
      </header>

      <ul className="space-y-3">
        {vacancies.map((job) => {
          const eligible = meetsJobRequirements(stats, job.requirements)
          const chance = calculateSuccessChance(job, stats, companionInterviewBonus)
          const isEmployed = employedJobId === job.id
          const wasRejected = rejectedJobIds.includes(job.id)
          const wasApplied = appliedJobIds.includes(job.id)

          return (
            <li
              key={job.id}
              className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-4 backdrop-blur-sm"
            >
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-ice-100">{job.title}</h3>
                  <p className="text-xs text-slate-500">{job.company}</p>
                </div>
                <span className="shrink-0 rounded-lg bg-ice-800/40 px-2 py-1 text-sm font-medium text-emerald-300">
                  {job.salary} зубр.
                </span>
              </div>

              <p className="mb-3 text-sm text-slate-400">{job.description}</p>

              <div className="mb-3 flex flex-wrap gap-2 text-xs">
                {formatRequirements(job.requirements).map((req) => (
                  <span
                    key={req}
                    className="rounded bg-slate-800/60 px-2 py-0.5 text-slate-400"
                  >
                    {req}
                  </span>
                ))}
                <span className="rounded bg-amber-900/30 px-2 py-0.5 text-amber-300/90">
                  Шанс: ~{chance}%
                </span>
              </div>

              {isEmployed ? (
                <span className="text-sm text-emerald-400">✓ Текущая работа</span>
              ) : (
                <button
                  type="button"
                  disabled={!eligible || !!employedJobId}
                  onClick={() => onApply(job.id)}
                  className="rounded-lg bg-ice-800/60 px-4 py-2 text-sm font-medium text-ice-100 transition hover:bg-ice-800 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {!eligible
                    ? 'Не подходите по требованиям'
                    : employedJobId
                      ? 'Сначала увольтесь'
                      : wasRejected
                        ? 'Пройти собеседование снова'
                        : wasApplied
                          ? 'Повторное собеседование'
                          : 'Откликнуться'}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
