import { hiddenLocations } from '../mystery/hiddenLocations'
import { locations, locationsById as publicById } from './locations'
import type { Location } from '../../types/world'

const hiddenById: Record<string, Location> = Object.fromEntries(
  hiddenLocations.map((loc) => [loc.id, loc]),
)

export { npcs, npcsById, getNpc } from './npcs'

export function getLocation(id: string): Location | undefined {
  return publicById[id] ?? hiddenById[id]
}

export function getVisibleLocations(unlockedHiddenIds: string[]): Location[] {
  const hidden = hiddenLocations.filter((loc) =>
    unlockedHiddenIds.includes(loc.id),
  )
  return [...locations, ...hidden]
}

export function getTravelConnections(
  locationId: string,
  unlockedHiddenIds: string[],
): string[] {
  const loc = getLocation(locationId)
  if (!loc) return []

  const base = [...loc.connections]

  if (locationId === 'metro' && unlockedHiddenIds.includes('order-hideout')) {
    if (!base.includes('order-hideout')) base.push('order-hideout')
  }
  if (
    locationId === 'employment-center' &&
    unlockedHiddenIds.includes('hr-basement')
  ) {
    if (!base.includes('hr-basement')) base.push('hr-basement')
  }
  if (
    locationId === 'abandoned-bc' &&
    unlockedHiddenIds.includes('rooftop-antenna')
  ) {
    if (!base.includes('rooftop-antenna')) base.push('rooftop-antenna')
  }

  for (const hiddenId of unlockedHiddenIds) {
    const hidden = hiddenById[hiddenId]
    if (hidden?.connections.includes(locationId) && !base.includes(hiddenId)) {
      base.push(hiddenId)
    }
  }

  return base
}
