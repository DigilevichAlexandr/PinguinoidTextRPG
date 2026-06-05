import { complex } from './complex'
import { garbageCollectorsUnion } from './garbage-collectors-union'
import { worldCorporation } from './world-corporation'
import type { Faction, FactionId } from '../../../types/lore'

export const factions: Faction[] = [complex, worldCorporation, garbageCollectorsUnion]

export const factionsById: Record<FactionId, Faction> = {
  complex,
  'world-corporation': worldCorporation,
  'garbage-collectors-union': garbageCollectorsUnion,
}

export function getFaction(id: FactionId): Faction {
  return factionsById[id]
}
