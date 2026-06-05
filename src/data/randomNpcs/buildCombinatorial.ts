import type { RandomNpcTemplate, NpcAttitudeId } from '../../types/randomNpc'
import {
  COMBO_PROFESSIONS,
  DIALOGUE_CLOSERS,
  DIALOGUE_OPENERS,
  NAME_CORES,
  NAME_PREFIXES,
} from './combinatorialParts'

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function buildName(prefix: string, core: string, index: number): string {
  const variants = [
    `${prefix} ${capitalize(core)}`,
    `${capitalize(core)}-${index}`,
    `${prefix} ${capitalize(core)}-${index}`,
  ]
  return variants[index % variants.length]!
}

function buildDialogues(
  name: string,
  profession: string,
  attitude: NpcAttitudeId,
): string[] {
  const openers = DIALOGUE_OPENERS[attitude]
  const opener = openers[Math.floor(openers.length / 2)]!
    .replace('{profession}', profession)
  const closer = DIALOGUE_CLOSERS[0]!

  return [
    opener,
    `«${name} на связи. ${profession} — не шутка, хотя смешно. ${closer.replace(/«|»/g, '')}»`,
    `${closer}`,
  ]
}

function slugify(prefix: string, core: string, profession: string): string {
  const raw = `${prefix}-${core}-${profession}`
    .toLowerCase()
    .replace(/[^a-zа-яё0-9]+/gi, '-')
    .replace(/-+/g, '-')
    .slice(0, 60)
  return `combo-${raw}`
}

/** Строит комбинаторные шаблоны из частей */
export function buildCombinatorialTemplates(): RandomNpcTemplate[] {
  const templates: RandomNpcTemplate[] = []
  const seen = new Set<string>()

  let index = 0
  for (const prefix of NAME_PREFIXES) {
    for (const core of NAME_CORES) {
      const profEntry = COMBO_PROFESSIONS[index % COMBO_PROFESSIONS.length]!
      const name = buildName(prefix, core, index)
      const id = slugify(prefix, core, profEntry.profession)

      if (seen.has(id)) {
        index++
        continue
      }
      seen.add(id)

      templates.push({
        id,
        name,
        profession: profEntry.profession,
        attitude: profEntry.attitude,
        dialogues: buildDialogues(name, profEntry.profession, profEntry.attitude),
      })
      index++
    }
  }

  return templates
}
