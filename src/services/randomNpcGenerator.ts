import { getAllNpcTemplates } from '../data/randomNpcs/registry'
import { getAttitude } from '../data/randomNpcs/attitudes'
import type { GeneratedRandomNpc, RandomNpcTemplate } from '../types/randomNpc'

let instanceCounter = 0

export interface GenerateRandomNpcOptions {
  locationId: string
  gameDay: number
  /** Исключить уже встреченные templateId */
  excludeTemplateIds?: string[]
  /** Фиксированный seed 0..1 для воспроизводимости */
  seed?: number
}

function randomIndex(max: number, seed?: number): number {
  if (seed !== undefined) {
    return Math.floor(seed * max) % max
  }
  return Math.floor(Math.random() * max)
}

function pickDialogue(template: RandomNpcTemplate, seed?: number): string {
  const idx = randomIndex(template.dialogues.length, seed)
  return template.dialogues[idx] ?? template.dialogues[0]!
}

function createInstanceId(): string {
  instanceCounter += 1
  return `rnd-${Date.now()}-${instanceCounter}`
}

/** Сгенерировать случайного NPC из пула шаблонов */
export function generateRandomNpc(
  options: GenerateRandomNpcOptions,
): GeneratedRandomNpc {
  const all = getAllNpcTemplates()
  const exclude = new Set(options.excludeTemplateIds ?? [])
  const pool = all.filter((t) => !exclude.has(t.id))

  const templates = pool.length > 0 ? pool : all
  const templateIdx = randomIndex(templates.length, options.seed)
  const template = templates[templateIdx]!

  return {
    instanceId: createInstanceId(),
    templateId: template.id,
    name: template.name,
    profession: template.profession,
    attitude: template.attitude,
    dialogue: pickDialogue(template, options.seed),
    locationId: options.locationId,
    gameDay: options.gameDay,
    metAt: new Date().toISOString(),
  }
}

/** Сгенерировать несколько уникальных NPC */
export function generateRandomNpcs(
  count: number,
  options: GenerateRandomNpcOptions,
): GeneratedRandomNpc[] {
  const result: GeneratedRandomNpc[] = []
  const usedTemplates = new Set(options.excludeTemplateIds ?? [])

  for (let i = 0; i < count; i++) {
    const npc = generateRandomNpc({
      ...options,
      excludeTemplateIds: [...usedTemplates],
      seed: options.seed !== undefined ? (options.seed + i * 0.013) % 1 : undefined,
    })
    usedTemplates.add(npc.templateId)
    result.push(npc)
  }

  return result
}

export function resolveGeneratedNpc(
  instance: GeneratedRandomNpc,
): {
  name: string
  role: string
  attitudeLabel: string
  attitudeDescription: string
  greeting: string
  talkEffects: ReturnType<typeof getAttitude>['talkEffects']
} {
  const attitude = getAttitude(instance.attitude)

  return {
    name: instance.name,
    role: instance.profession,
    attitudeLabel: attitude.label,
    attitudeDescription: attitude.description,
    greeting: instance.dialogue,
    talkEffects: attitude.talkEffects,
  }
}

export function getGeneratorStats(): {
  templateCount: number
  explicitCount: number
  combinatorialCount: number
} {
  const all = getAllNpcTemplates()
  const explicit = all.filter((t) => !t.id.startsWith('combo-')).length
  return {
    templateCount: all.length,
    explicitCount: explicit,
    combinatorialCount: all.length - explicit,
  }
}
