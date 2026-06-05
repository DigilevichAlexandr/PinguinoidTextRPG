import { allDailyEvents } from './allEvents'
import type { DailyEvent } from '../../types/dailyEvent'

export const dailyEvents: DailyEvent[] = allDailyEvents

export const dailyEventsById: Record<string, DailyEvent> = Object.fromEntries(
  dailyEvents.map((e) => [e.id, e]),
)

export function getDailyEvent(id: string): DailyEvent | undefined {
  return dailyEventsById[id]
}
