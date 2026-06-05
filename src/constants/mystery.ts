import type { MysteryState } from '../types/mystery'

export const INITIAL_MYSTERY: MysteryState = {
  unlocked: false,
  stage: 0,
  cluesFound: [],
  unlockedLocationIds: [],
  metSecretNpcIds: [],
  orderJoined: false,
  vampireRevealed: false,
  completed: false,
}
