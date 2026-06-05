import type { LocationEvent, NPC, TimeOfDay } from '../types/world'

export function isNpcAvailable(npc: NPC, time: TimeOfDay): boolean {
  if (!npc.availableAt?.length) return true
  return npc.availableAt.includes(time)
}

export function getAvailableEvents(
  events: LocationEvent[],
  time: TimeOfDay,
): LocationEvent[] {
  return events.filter(
    (event) => !event.timeOfDay?.length || event.timeOfDay.includes(time),
  )
}

export function pickRandomEvent(
  events: LocationEvent[],
  time: TimeOfDay,
): LocationEvent | null {
  const available = getAvailableEvents(events, time)
  if (available.length === 0) return null

  const totalWeight = available.reduce((sum, e) => sum + e.weight, 0)
  let roll = Math.random() * totalWeight

  for (const event of available) {
    roll -= event.weight
    if (roll <= 0) return event
  }

  return available[available.length - 1]!
}
