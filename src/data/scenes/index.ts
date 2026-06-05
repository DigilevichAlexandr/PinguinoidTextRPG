import type { Scene } from '../../types/game'
import { chapters } from '../chapters'
import { chapter2 } from '../chapters/chapter2'
import { CHARACTER_SCENES } from '../characters/storyScenes'

/** Мистическая линия из legacy-главы (доступна через расследование и персонажей) */
const MYSTERY_SCENES = chapter2.scenes.filter((s) => s.id.startsWith('mystery-'))

const allScenes: Scene[] = [
  ...chapters.flatMap((chapter) => chapter.scenes),
  ...MYSTERY_SCENES,
  ...CHARACTER_SCENES,
]

export const scenesById: Record<string, Scene> = Object.fromEntries(
  allScenes.map((scene) => [scene.id, scene]),
)

export const START_SCENE_ID = chapters[0]?.startSceneId ?? 'wake-up'

export function getScene(id: string): Scene | undefined {
  return scenesById[id]
}
