import type { InventorySlot, ItemGrant } from './item'
import type { ActiveInterview } from './jobs'
import type { ActiveDailyEvent } from './dailyEvent'
import type { MysteryState } from './mystery'
import type { RelationshipsState } from './character'
import type { GeneratedRandomNpc } from './randomNpc'
import type { ActiveCombat, CombatStats } from './combat'
import type { GameView, TimeOfDay } from './world'

export type StatKey = 'health' | 'money' | 'mood' | 'reputation' | 'hunger'

export interface CharacterStats {
  health: number
  money: number
  mood: number
  reputation: number
  hunger: number
}

export interface StatEffect {
  stat: StatKey
  value: number
}

export interface Choice {
  id: string
  text: string
  nextSceneId: string
  effects?: StatEffect[]
  /** Предметы, которые игрок получает при выборе */
  grantItems?: ItemGrant[]
  /** Скрыть выбор, если предмет уже есть в инвентаре */
  hideIfHasItem?: string
  /** Скрыть выбор, если условие не выполнено */
  requires?: Partial<Record<StatKey, { min?: number; max?: number }>>
  /** Требуются улики расследования */
  requiresClues?: string[]
  /** Требуется этап расследования */
  requiresMysteryStage?: { min?: number; max?: number }
  /** Скрыть, если улика уже найдена */
  hideIfClueFound?: string
  /** Найти улики при выборе */
  grantClues?: string[]
  /** Разблокировать скрытые локации */
  unlockLocations?: string[]
  /** Сдвинуть этап расследования */
  advanceMysteryStage?: number
  /** Начать/продолжить мистическую линию */
  unlockMystery?: boolean
  /** Изменить отношения с персонажем */
  changeRelationship?: { characterId: string; delta: number }
  /** Требуется уровень отношений */
  requiresRelationship?: { characterId: string; min?: number; max?: number }
  /** Требуется спутник в группе */
  requiresCompanion?: string
  /** Взять персонажа в спутники */
  recruitCompanion?: string
  /** Запуск сцены предательства */
  triggerBetrayal?: string
  /** Познакомиться с персонажами */
  meetCharacters?: string[]
  /** Начать бой */
  startCombat?: string
  /** Установить флаги сюжета */
  setStoryFlags?: string[]
  /** Требуются все флаги сюжета */
  requiresStoryFlags?: string[]
  /** Вернуться в режим исследования города после выбора */
  returnToExplore?: boolean
}

export interface Scene {
  id: string
  chapterId?: string
  title?: string
  text: string | string[]
  choices: Choice[]
  /** Автоматические эффекты при входе в сцену */
  onEnter?: StatEffect[]
}

export interface Chapter {
  id: string
  number: number
  title: string
  startSceneId: string
  scenes: Scene[]
}

export interface ActiveWorldEvent {
  eventId: string
  locationId: string
}

export interface GameState {
  started: boolean
  currentSceneId: string
  stats: CharacterStats
  inventory: InventorySlot[]
  visitedScenes: string[]
  /** Текущая локация на карте Грустнограда */
  currentLocationId: string
  /** Время суток */
  timeOfDay: TimeOfDay
  /** Режим: сюжет или исследование города */
  gameView: GameView
  /** Активное случайное событие в локации */
  activeWorldEvent: ActiveWorldEvent | null
  /** Текущая работа (id вакансии) */
  employedJobId: string | null
  /** Отклики и отказы */
  appliedJobIds: string[]
  rejectedJobIds: string[]
  /** Активное собеседование */
  activeInterview: ActiveInterview | null
  /** Мистическое расследование */
  mystery: MysteryState
  /** Игровой день (1 = первое утро) */
  gameDay: number
  /** Событие текущего дня */
  activeDailyEvent: ActiveDailyEvent | null
  /** Уже выпавшие события (для избежания повторов) */
  triggeredDailyEventIds: string[]
  /** Отношения с персонажами */
  relationships: RelationshipsState
  /** Спутники, путешествующие с игроком */
  companions: string[]
  /** Встреченные случайные NPC */
  randomNpcInstances: GeneratedRandomNpc[]
  /** RPG-характеристики для конфликтов */
  combatStats: CombatStats
  /** Активный нестандартный конфликт */
  activeCombat: ActiveCombat | null
  /** Накопленные решения игрока за всю кампанию */
  storyFlags: string[]
  /** Полученные финальные концовки */
  achievedEndings: string[]
  /** Сцена сюжета, к которой вернуться после диалога персонажа */
  storyResumeSceneId: string | null
  startedAt: string
  lastPlayedAt: string
}

export type GameScreen = 'start' | 'game'
