import type { CombatEncounter } from '../../types/combat'
import { COMBAT_ABILITIES, ABILITIES_BY_ID } from './abilities'
import { ENCOUNTERS_BY_ID } from './encounters'

export { COMBAT_ABILITIES, ABILITIES_BY_ID } from './abilities'
export { COMBAT_ENCOUNTERS, ENCOUNTERS_BY_ID } from './encounters'

export function getEncounter(id: string): CombatEncounter | undefined {
  return ENCOUNTERS_BY_ID[id]
}

export function getAbility(id: string) {
  return ABILITIES_BY_ID[id]
}

export function getAvailableAbilities(companionIds: string[]) {
  const owners = new Set(['pinguinoid', ...companionIds])
  return COMBAT_ABILITIES.filter((a) => owners.has(a.owner))
}
