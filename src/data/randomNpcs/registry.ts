import type { RandomNpcTemplate } from '../../types/randomNpc'
import { buildCombinatorialTemplates } from './buildCombinatorial'
import { EXPLICIT_TEMPLATES } from './explicitTemplates'

/** Расширяемый реестр дополнительных шаблонов */
const extensionRegistry: RandomNpcTemplate[] = []

let cachedAll: RandomNpcTemplate[] | null = null
let cachedById: Map<string, RandomNpcTemplate> | null = null

function rebuildCache(): void {
  const combinatorial = buildCombinatorialTemplates()
  const seen = new Set<string>()
  const all: RandomNpcTemplate[] = []

  for (const t of [...EXPLICIT_TEMPLATES, ...combinatorial, ...extensionRegistry]) {
    if (seen.has(t.id)) continue
    seen.add(t.id)
    all.push(t)
  }

  cachedAll = all
  cachedById = new Map(all.map((t) => [t.id, t]))
}

/** Добавить шаблоны из модов, DLC или других модулей */
export function registerNpcTemplates(templates: RandomNpcTemplate[]): void {
  extensionRegistry.push(...templates)
  cachedAll = null
  cachedById = null
}

export function getAllNpcTemplates(): RandomNpcTemplate[] {
  if (!cachedAll) rebuildCache()
  return cachedAll!
}

export function getTemplateById(id: string): RandomNpcTemplate | undefined {
  if (!cachedById) rebuildCache()
  return cachedById!.get(id)
}

export function getTemplateCount(): number {
  return getAllNpcTemplates().length
}
