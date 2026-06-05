import type { Choice } from '../types/game'
import type { MysteryState } from '../types/mystery'

export function hasAllClues(mystery: MysteryState, clueIds: string[]): boolean {
  return clueIds.every((id) => mystery.cluesFound.includes(id))
}

export function meetsMysteryStage(
  mystery: MysteryState,
  requires?: { min?: number; max?: number },
): boolean {
  if (!requires) return true
  if (requires.min !== undefined && mystery.stage < requires.min) return false
  if (requires.max !== undefined && mystery.stage > requires.max) return false
  return true
}

export function isChoiceAvailable(
  choice: Choice,
  mystery: MysteryState,
): boolean {
  if (choice.hideIfClueFound && mystery.cluesFound.includes(choice.hideIfClueFound)) {
    return false
  }
  if (choice.requiresClues?.length && !hasAllClues(mystery, choice.requiresClues)) {
    return false
  }
  if (!meetsMysteryStage(mystery, choice.requiresMysteryStage)) {
    return false
  }
  return true
}

export function applyMysteryChoice(
  mystery: MysteryState,
  choice: Choice,
): MysteryState {
  let next = { ...mystery }

  if (choice.unlockMystery && !next.unlocked) {
    next = { ...next, unlocked: true, stage: Math.max(next.stage, 1) }
  }

  if (choice.grantClues?.length) {
    const clues = [...next.cluesFound]
    for (const clue of choice.grantClues) {
      if (!clues.includes(clue)) clues.push(clue)
    }
    next = { ...next, cluesFound: clues }
  }

  if (choice.unlockLocations?.length) {
    const locs = [...next.unlockedLocationIds]
    for (const loc of choice.unlockLocations) {
      if (!locs.includes(loc)) locs.push(loc)
    }
    next = { ...next, unlockedLocationIds: locs }
  }

  if (choice.advanceMysteryStage !== undefined) {
    next = {
      ...next,
      stage: Math.max(next.stage, choice.advanceMysteryStage),
    }
  }

  return next
}
