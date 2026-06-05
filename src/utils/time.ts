import { TIME_ORDER } from '../constants/time'
import type { TimeOfDay } from '../types/world'

export function advanceTime(current: TimeOfDay, steps = 1): TimeOfDay {
  const index = TIME_ORDER.indexOf(current)
  return TIME_ORDER[(index + steps) % TIME_ORDER.length]!
}
