import { dailyEvents, getDailyEvent } from '../data/dailyEvents'
import type { DailyEvent, DailyEventChoice } from '../types/dailyEvent'
import type { GameState, StatEffect } from '../types/game'
import { addItems } from './inventory'
import { applyEffects } from './stats'
import { applyMysteryChoice } from './mystery'
import { advanceTime } from './time'
import { getCompanionBonuses } from './relationships'

export function pickDailyEvent(seenIds: string[]): DailyEvent {
  const unseen = dailyEvents.filter((e) => !seenIds.includes(e.id))
  const pool = unseen.length > 0 ? unseen : dailyEvents

  const totalWeight = pool.reduce((sum, e) => sum + (e.weight ?? 1), 0)
  let roll = Math.random() * totalWeight

  for (const event of pool) {
    roll -= event.weight ?? 1
    if (roll <= 0) return event
  }

  return pool[pool.length - 1]!
}

export function advanceGameTime(
  state: GameState,
  steps = 1,
): GameState {
  let timeOfDay = state.timeOfDay
  let gameDay = state.gameDay
  let activeDailyEvent = state.activeDailyEvent
  let triggeredDailyEventIds = [...state.triggeredDailyEventIds]

  for (let i = 0; i < steps; i++) {
    const prev = timeOfDay
    timeOfDay = advanceTime(timeOfDay)

    if (prev === 'night' && timeOfDay === 'morning') {
      gameDay += 1

      if (!activeDailyEvent || activeDailyEvent.day < gameDay) {
        const event = pickDailyEvent(triggeredDailyEventIds)
        activeDailyEvent = { eventId: event.id, day: gameDay }
        triggeredDailyEventIds.push(event.id)

        if (triggeredDailyEventIds.length > dailyEvents.length) {
          triggeredDailyEventIds = triggeredDailyEventIds.slice(-30)
        }
      }
    }
  }

  return {
    ...state,
    timeOfDay,
    gameDay,
    activeDailyEvent,
    triggeredDailyEventIds,
    lastPlayedAt: new Date().toISOString(),
  }
}

export function applyDailyEventEffects(
  state: GameState,
  event: DailyEvent,
  choice?: DailyEventChoice,
): GameState {
  let stats = state.stats
  let inventory = state.inventory
  let mystery = state.mystery

  const effects = choice?.effects ?? event.effects
  const companionEffects: StatEffect[] = []
  const { eventBonus } = getCompanionBonuses(state.companions)
  if (eventBonus.mood) companionEffects.push({ stat: 'mood', value: eventBonus.mood })
  if (eventBonus.money) companionEffects.push({ stat: 'money', value: eventBonus.money })
  if (eventBonus.reputation) {
    companionEffects.push({ stat: 'reputation', value: eventBonus.reputation })
  }

  const allEffects = [...(effects ?? []), ...companionEffects]
  if (allEffects.length) {
    stats = applyEffects(stats, allEffects)
  }

  const items = choice?.grantItems ?? event.grantItems
  if (items?.length) {
    inventory = addItems(inventory, items)
  }

  if (event.grantClues?.length) {
    const clues = [...mystery.cluesFound]
    for (const clue of event.grantClues) {
      if (!clues.includes(clue)) clues.push(clue)
    }
    mystery = { ...mystery, cluesFound: clues }
  }

  if (event.unlockMystery || choice?.unlockMystery) {
    mystery = applyMysteryChoice(mystery, {
      id: 'daily-event',
      text: '',
      nextSceneId: '',
      unlockMystery: true,
    })
  }

  return {
    ...state,
    stats,
    inventory,
    mystery,
    activeDailyEvent: null,
    lastPlayedAt: new Date().toISOString(),
  }
}

export function resolveDailyEvent(
  state: GameState,
  choiceId?: string,
): GameState {
  if (!state.activeDailyEvent) return state

  const event = getDailyEvent(state.activeDailyEvent.eventId)
  if (!event) {
    return { ...state, activeDailyEvent: null }
  }

  const choice = choiceId
    ? event.choices?.find((c) => c.id === choiceId)
    : undefined

  return applyDailyEventEffects(state, event, choice)
}
