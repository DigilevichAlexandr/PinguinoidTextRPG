import type { Choice, CharacterStats } from '../types/game'
import type { InventorySlot } from '../types/item'
import type { MysteryState } from '../types/mystery'
import type { RelationshipsState } from '../types/character'
import { hasItem } from './inventory'
import { isChoiceAvailable } from './mystery'
import { meetsRelationshipRequirement } from './relationships'
import { meetsRequirements } from './stats'

export function isStoryChoiceAvailable(
  choice: Choice,
  stats: CharacterStats,
  inventory: InventorySlot[],
  mystery: MysteryState,
  relationships: RelationshipsState,
  companions: string[],
  storyFlags: string[] = [],
): boolean {
  if (choice.hideIfHasItem && hasItem(inventory, choice.hideIfHasItem)) {
    return false
  }
  if (!meetsRequirements(stats, choice.requires)) return false
  if (!isChoiceAvailable(choice, mystery)) return false

  if (choice.requiresRelationship) {
    const { characterId, min, max } = choice.requiresRelationship
    if (!meetsRelationshipRequirement(relationships, characterId, min, max)) {
      return false
    }
  }

  if (choice.requiresCompanion && !companions.includes(choice.requiresCompanion)) {
    return false
  }

  if (choice.requiresStoryFlags?.length) {
    if (!choice.requiresStoryFlags.every((f) => storyFlags.includes(f))) {
      return false
    }
  }

  return true
}
