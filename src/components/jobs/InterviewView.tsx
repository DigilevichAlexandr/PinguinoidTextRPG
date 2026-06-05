import { getVacancy } from '../../data/jobs'
import type { ActiveInterview } from '../../types/jobs'
import type { CharacterStats } from '../../types/game'
import { calculateSuccessChance } from '../../utils/interview'

interface InterviewViewProps {
  interview: ActiveInterview
  stats: CharacterStats
  companionInterviewBonus?: number
  onNextDialogue: () => void
  onFinish: () => void
  onLeave: () => void
}

export function InterviewView({
  interview,
  stats,
  companionInterviewBonus = 0,
  onNextDialogue,
  onFinish,
  onLeave,
}: InterviewViewProps) {
  const job = getVacancy(interview.jobId)
  if (!job) return null

  const { recruiter } = job
  const chance = calculateSuccessChance(job, stats, companionInterviewBonus)
  const isDialoguePhase = interview.success === null
  const currentLine = recruiter.dialogue[interview.dialogueIndex]
  const isLastLine = interview.dialogueIndex >= recruiter.dialogue.length - 1
  const isResultPhase = interview.success !== null

  return (
    <article className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm">
      <div className="mb-4 border-b border-ice-800/40 pb-4">
        <p className="text-xs uppercase tracking-wider text-slate-500">Собеседование</p>
        <h2 className="text-xl font-bold text-ice-100">{job.title}</h2>
        <p className="text-sm text-slate-400">
          {recruiter.name} · {recruiter.company}
        </p>
      </div>

      {isDialoguePhase && currentLine && (
        <>
          <div className="novel-text mb-6 space-y-4">
            <p className="text-base text-slate-300 leading-relaxed italic">
              {currentLine}
            </p>
            {!isLastLine && (
              <p className="text-sm text-slate-500">
                Реплика {interview.dialogueIndex + 1} из {recruiter.dialogue.length}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={isLastLine ? onFinish : onNextDialogue}
              className="flex-1 rounded-lg bg-ice-800/60 px-4 py-3 text-sm font-medium text-ice-100 transition hover:bg-ice-800"
            >
              {isLastLine ? 'Узнать результат...' : 'Ответить →'}
            </button>
            <button
              type="button"
              onClick={onLeave}
              className="rounded-lg border border-ice-800/60 px-4 py-3 text-sm text-slate-400 transition hover:text-slate-200"
            >
              Сбежать
            </button>
          </div>
        </>
      )}

      {isResultPhase && (
        <>
          <div className="novel-text mb-6 space-y-4">
            <p
              className={`text-lg font-semibold ${
                interview.success ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {interview.success ? 'Принят!' : 'Отказ'}
            </p>
            <p className="text-base text-slate-300 leading-relaxed italic">
              {interview.success ? recruiter.successLine : recruiter.failureLine}
            </p>
            {interview.rolledChance !== null && (
              <p className="text-sm text-slate-500">
                Ваш шанс был ~{Math.round(chance)}%. Выпало: {interview.rolledChance}.
                {interview.success
                  ? ' Удача на вашей стороне.'
                  : ' В следующий раз, может, и повезёт.'}
              </p>
            )}
            {interview.success && (
              <p className="text-sm text-emerald-300/80">
                Зарплата: {job.salary} зубр. Настроение и репутация изменились.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onLeave}
            className="w-full rounded-lg bg-ice-800/60 px-4 py-3 text-sm font-medium text-ice-100 transition hover:bg-ice-800"
          >
            Вернуться к вакансиям
          </button>
        </>
      )}
    </article>
  )
}
