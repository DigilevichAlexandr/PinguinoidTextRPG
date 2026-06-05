import type { Chapter } from '../../types/game'
import { storyArcChapters } from './storyArc'

export const chapters: Chapter[] = storyArcChapters

export const chaptersById: Record<string, Chapter> = Object.fromEntries(
  chapters.map((chapter) => [chapter.id, chapter]),
)

export function getChapterBySceneId(sceneId: string): Chapter | undefined {
  return chapters.find((chapter) =>
    chapter.scenes.some((scene) => scene.id === sceneId),
  )
}
