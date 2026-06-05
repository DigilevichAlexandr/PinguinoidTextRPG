export interface JobRequirements {
  health?: { min?: number; max?: number }
  money?: { min?: number; max?: number }
  mood?: { min?: number; max?: number }
  reputation?: { min?: number; max?: number }
  hunger?: { min?: number; max?: number }
}

export interface JobRecruiter {
  name: string
  company: string
  /** Реплики рекрутера на собеседовании */
  dialogue: string[]
  successLine: string
  failureLine: string
}

export interface JobVacancy {
  id: string
  title: string
  company: string
  salary: number
  description: string
  requirements: JobRequirements
  /** Базовый шанс успеха (0–100) до модификаторов */
  baseSuccessChance: number
  recruiter: JobRecruiter
}

export interface ActiveInterview {
  jobId: string
  dialogueIndex: number
  rolledChance: number | null
  success: boolean | null
}
