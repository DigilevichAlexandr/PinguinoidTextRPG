import type { Choice, CharacterStats } from '../../types/game'
import type { InventorySlot } from '../../types/item'
import type { MysteryState } from '../../types/mystery'
import type { RelationshipsState } from '../../types/character'
import { isStoryChoiceAvailable } from '../../utils/choiceAvailability'

interface ChoiceListProps {
  choices: Choice[]
  stats: CharacterStats
  inventory: InventorySlot[]
  mystery: MysteryState
  relationships: RelationshipsState
  companions: string[]
  storyFlags?: string[]
  onChoose: (choice: Choice) => void
}

export function ChoiceList({
  choices,
  stats,
  inventory,
  mystery,
  relationships,
  companions,
  storyFlags = [],
  onChoose,
}: ChoiceListProps) {
  const available = choices.filter((choice) =>
    isStoryChoiceAvailable(
      choice,
      stats,
      inventory,
      mystery,
      relationships,
      companions,
      storyFlags,
    ),
  )

  return (
    <ul className="space-y-2">
      {available.map((choice) => (
        <li key={choice.id}>
          <button
            type="button"
            data-testid={`choice-${choice.id}`}
            onClick={() => onChoose(choice)}
            className="w-full rounded-lg border border-ice-800/60 bg-ice-900/30 px-4 py-3 text-left text-slate-100 transition hover:border-ice-200/40 hover:bg-ice-800/40 active:scale-[0.99]"
          >
            {choice.text}
          </button>
        </li>
      ))}
    </ul>
  )
}
