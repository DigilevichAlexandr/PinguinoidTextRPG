import type { CharacterStats, Choice, Scene } from '../../types/game'
import type { InventorySlot } from '../../types/item'
import type { MysteryState } from '../../types/mystery'
import type { RelationshipsState } from '../../types/character'
import { ChoiceList } from './ChoiceList'

interface SceneViewProps {
  scene: Scene
  stats: CharacterStats
  inventory: InventorySlot[]
  mystery: MysteryState
  relationships: RelationshipsState
  companions: string[]
  storyFlags?: string[]
  onChoose: (choice: Choice) => void
}

export function SceneView({
  scene,
  stats,
  inventory,
  mystery,
  relationships,
  companions,
  storyFlags = [],
  onChoose,
}: SceneViewProps) {
  const paragraphs = Array.isArray(scene.text) ? scene.text : [scene.text]

  return (
    <article
      data-testid="scene-view"
      className="rounded-xl border border-ice-800/50 bg-slate-900/60 p-6 backdrop-blur-sm"
    >
      {scene.title && (
        <h2 className="mb-5 border-b border-ice-800/40 pb-3 text-xl font-bold text-ice-100">
          {scene.title}
        </h2>
      )}
      <div className="novel-text mb-8 space-y-4 text-base text-slate-300 leading-relaxed">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="indent-4 first:indent-0">
            {paragraph}
          </p>
        ))}
      </div>
      <ChoiceList
        choices={scene.choices}
        stats={stats}
        inventory={inventory}
        mystery={mystery}
        relationships={relationships}
        companions={companions}
        storyFlags={storyFlags}
        onChoose={onChoose}
      />
    </article>
  )
}
