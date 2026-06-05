import { encyclopediaEntries } from './entries'
import type { EncyclopediaCategory, EncyclopediaEntry } from '../../../types/lore'

export const CATEGORY_LABELS: Record<EncyclopediaCategory, string> = {
  world: 'Мир',
  faction: 'Фракции',
  character: 'Персонажи',
  place: 'Места',
  concept: 'Понятия',
  event: 'События',
}

export const encyclopediaById: Record<string, EncyclopediaEntry> =
  Object.fromEntries(encyclopediaEntries.map((e) => [e.id, e]))

export function getEncyclopediaEntry(id: string): EncyclopediaEntry | undefined {
  return encyclopediaById[id]
}

export function getEntriesByCategory(
  category: EncyclopediaCategory,
): EncyclopediaEntry[] {
  return encyclopediaEntries.filter((e) => e.category === category)
}

export { encyclopediaEntries }
