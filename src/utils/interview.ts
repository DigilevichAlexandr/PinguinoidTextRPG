import type { CharacterStats, StatKey } from '../types/game'
import type { JobRequirements, JobVacancy } from '../types/jobs'

export function meetsJobRequirements(
  stats: CharacterStats,
  requirements: JobRequirements,
): boolean {
  return Object.entries(requirements).every(([key, rule]) => {
    const stat = key as StatKey
    const value = stats[stat]
    if (rule?.min !== undefined && value < rule.min) return false
    if (rule?.max !== undefined && value > rule.max) return false
    return true
  })
}

export function calculateSuccessChance(
  job: JobVacancy,
  stats: CharacterStats,
  companionInterviewBonus = 0,
): number {
  let penalty = 0

  for (const [key, rule] of Object.entries(job.requirements)) {
    const stat = key as StatKey
    const value = stats[stat]
    if (rule?.min !== undefined && value < rule.min) {
      penalty += (rule.min - value) * 0.6
    }
    if (rule?.max !== undefined && value > rule.max) {
      penalty += (value - rule.max) * 0.4
    }
  }

  const statBonus =
    stats.reputation * 0.28 +
    stats.mood * 0.22 +
    stats.health * 0.1 -
    stats.hunger * 0.14

  return Math.round(
    Math.min(
      92,
      Math.max(8, job.baseSuccessChance + statBonus - penalty + companionInterviewBonus),
    ),
  )
}

export function rollInterview(successChance: number): {
  success: boolean
  roll: number
} {
  const roll = Math.random() * 100
  return { success: roll < successChance, roll: Math.round(roll) }
}

export function formatRequirements(requirements: JobRequirements): string[] {
  const labels: Record<StatKey, string> = {
    health: 'Здоровье',
    money: 'Деньги',
    mood: 'Настроение',
    reputation: 'Репутация',
    hunger: 'Голод',
  }

  const lines: string[] = []

  for (const [key, rule] of Object.entries(requirements)) {
    const stat = key as StatKey
    if (rule?.min !== undefined) {
      lines.push(`${labels[stat]} от ${rule.min}`)
    }
    if (rule?.max !== undefined) {
      lines.push(`${labels[stat]} до ${rule.max}`)
    }
  }

  return lines
}
