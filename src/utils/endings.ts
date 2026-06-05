import { CHOICE_STORY_FLAGS } from '../data/story/choiceFlags'
import { SCENE_STORY_FLAGS } from '../data/story/sceneFlags'
import { STORY_ENDINGS } from '../data/story/endings'
import type { EndingCondition, EndingContext, StoryEnding } from '../types/story'
import type { Choice, GameState } from '../types/game'

function hasAllFlags(ctx: EndingContext, flags: string[]): boolean {
  return flags.every((f) => ctx.storyFlags.includes(f))
}

function hasAnyFlag(ctx: EndingContext, flags: string[]): boolean {
  return flags.some((f) => ctx.storyFlags.includes(f))
}

function meetsStatConditions(
  ctx: EndingContext,
  stats?: EndingCondition['stats'],
): boolean {
  if (!stats) return true
  for (const [key, rule] of Object.entries(stats)) {
    const value = ctx.stats[key as keyof typeof ctx.stats]
    if (rule?.min !== undefined && value < rule.min) return false
    if (rule?.max !== undefined && value > rule.max) return false
  }
  return true
}

function meetsRelationConditions(
  ctx: EndingContext,
  rules?: EndingCondition['relationships'],
): boolean {
  if (!rules?.length) return true
  return rules.every((rule) => {
    const rel = ctx.relationships[rule.characterId]
    if (!rel?.met) return false
    if (rule.min !== undefined && rel.level < rule.min) return false
    if (rule.max !== undefined && rel.level > rule.max) return false
    return true
  })
}

function matchesCondition(ctx: EndingContext, condition: EndingCondition): boolean {
  if (condition.allFlags?.length && !hasAllFlags(ctx, condition.allFlags)) return false
  if (condition.anyFlags?.length && !hasAnyFlag(ctx, condition.anyFlags)) return false
  if (
    condition.visitedScenes?.length &&
    !condition.visitedScenes.every((s) => ctx.visitedScenes.includes(s))
  ) {
    return false
  }
  if (
    condition.anyVisitedScenes?.length &&
    !condition.anyVisitedScenes.some((s) => ctx.visitedScenes.includes(s))
  ) {
    return false
  }
  if (
    condition.notVisitedScenes?.length &&
    condition.notVisitedScenes.some((s) => ctx.visitedScenes.includes(s))
  ) {
    return false
  }
  if (!meetsStatConditions(ctx, condition.stats)) return false
  if (!meetsRelationConditions(ctx, condition.relationships)) return false
  if (condition.minCompanions !== undefined && ctx.companions.length < condition.minCompanions) {
    return false
  }
  if (condition.minHighRelations) {
    const { minLevel, count } = condition.minHighRelations
    const high = Object.values(ctx.relationships).filter(
      (r) => r.met && r.level >= minLevel,
    ).length
    if (high < count) return false
  }
  return true
}

function mergeSceneFlags(storyFlags: string[], visitedScenes: string[]): string[] {
  const merged = new Set(storyFlags)
  for (const sceneId of visitedScenes) {
    for (const flag of SCENE_STORY_FLAGS[sceneId] ?? []) {
      merged.add(flag)
    }
  }
  return [...merged]
}

export function buildEndingContext(state: GameState): EndingContext {
  return {
    storyFlags: mergeSceneFlags(state.storyFlags, state.visitedScenes),
    visitedScenes: state.visitedScenes,
    stats: state.stats,
    relationships: state.relationships,
    companions: state.companions,
  }
}

export function resolveEnding(state: GameState): StoryEnding {
  const ctx = buildEndingContext(state)
  let best: StoryEnding | null = null
  let bestPriority = -1

  for (const ending of STORY_ENDINGS) {
    if (!matchesCondition(ctx, ending.conditions)) continue
    if (ending.priority > bestPriority) {
      bestPriority = ending.priority
      best = ending
    }
  }

  return best ?? STORY_ENDINGS.find((e) => e.id === 'balanced-future')!
}

export function applyStoryFlagsFromChoice(
  storyFlags: string[],
  choice: Choice,
): string[] {
  const fromChoice = choice.setStoryFlags ?? CHOICE_STORY_FLAGS[choice.id] ?? []
  if (!fromChoice.length) return storyFlags
  const next = new Set(storyFlags)
  for (const flag of fromChoice) next.add(flag)
  return [...next]
}

export function hasStoryFlags(storyFlags: string[], required: string[]): boolean {
  return required.every((f) => storyFlags.includes(f))
}
