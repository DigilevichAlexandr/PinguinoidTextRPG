import type { TimeOfDay } from '../types/world'

export const TIME_ORDER: TimeOfDay[] = ['morning', 'day', 'evening', 'night']

export const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: 'Утро',
  day: 'День',
  evening: 'Вечер',
  night: 'Ночь',
}

export const TIME_ICONS: Record<TimeOfDay, string> = {
  morning: '🌅',
  day: '☀️',
  evening: '🌆',
  night: '🌙',
}

export const START_TIME: TimeOfDay = 'morning'
export const START_LOCATION_ID = 'apartment'
