import { useCallback, useEffect, useState } from 'react'
import { INITIAL_INVENTORY } from '../constants/inventory'
import { INITIAL_MYSTERY } from '../constants/mystery'
import { INITIAL_STATS } from '../constants/stats'
import { START_LOCATION_ID, START_TIME } from '../constants/time'
import { getItem } from '../data/items'
import { START_SCENE_ID } from '../data/scenes'
import { getVacancy } from '../data/jobs'
import { getLocation, getNpc, getTravelConnections } from '../data/world'
import { deleteSave, hasSave, loadGame, saveGame } from '../services/storage'
import type { Choice, GameScreen, GameState } from '../types/game'
import type { GameView } from '../types/world'
import { addItems, removeItem } from '../utils/inventory'
import { applyEffects } from '../utils/stats'
import {
  calculateSuccessChance,
  meetsJobRequirements,
  rollInterview,
} from '../utils/interview'
import { advanceGameTime, resolveDailyEvent as resolveDailyEventState } from '../utils/dailyEvents'
import { applyMysteryChoice } from '../utils/mystery'
import {
  applyChoiceRelationships,
  applyRelationshipAction,
  createInitialRelationships,
  dismissCompanion,
  getCompanionBonuses,
  meetCharacters,
  recruitCompanion,
} from '../utils/relationships'
import { pickRandomEvent } from '../utils/world'
import { getScene } from '../data/scenes'
import {
  RANDOM_NPC_PREFIX,
  getRandomNpcInstanceId,
  isRandomNpcId,
} from '../constants/randomNpc'
import { INITIAL_COMBAT_STATS } from '../constants/combat'
import { COMBAT_ENCOUNTERS } from '../data/combat'
import { generateRandomNpc, resolveGeneratedNpc } from '../services/randomNpcGenerator'
import {
  applyAbility,
  applyUnconventionalAction,
  closeCombat,
  startCombat,
} from '../utils/combat'
import type { RelationshipAction } from '../types/character'
import type { UnconventionalActionId } from '../types/combat'
import { RETURN_TO_CITY_SCENE_ID } from '../constants/story'
import { ENDING_RESOLVER_SCENE_ID } from '../data/story/endings'
import { applyStoryFlagsFromChoice, resolveEnding } from '../utils/endings'

const MYSTERY_START_SCENE = 'mystery-first-sign'

function isCampaignSceneId(sceneId: string): boolean {
  return sceneId.startsWith('ch') || sceneId.startsWith('mystery-')
}

function getMysteryResumeScene(mystery: GameState['mystery']): string {
  if (mystery.completed || mystery.stage >= 7) return 'mystery-crossroads'
  if (mystery.stage >= 5) return 'mystery-investigation-hub'
  if (mystery.stage >= 4) return 'mystery-order-briefing'
  if (mystery.stage >= 2) return 'mystery-empty-feeling'
  if (mystery.unlocked) return 'mystery-first-sign'
  return MYSTERY_START_SCENE
}

function finalizeMysteryChoice(mystery: GameState['mystery'], choice: Choice): GameState['mystery'] {
  let next = applyMysteryChoice(mystery, choice)

  if (choice.id === 'join-order') {
    next = { ...next, orderJoined: true }
  }
  if (choice.id === 'fight-vampire' || choice.id === 'mystery-end') {
    next = { ...next, vampireRevealed: true, completed: true }
  }
  if (choice.id === 'deal-end') {
    next = { ...next, vampireRevealed: true, completed: true }
  }

  return next
}

function createNewGame(): GameState {
  const now = new Date().toISOString()
  return {
    started: true,
    currentSceneId: START_SCENE_ID,
    stats: { ...INITIAL_STATS },
    inventory: INITIAL_INVENTORY.map((slot) => ({ ...slot })),
    visitedScenes: [START_SCENE_ID],
    currentLocationId: START_LOCATION_ID,
    timeOfDay: START_TIME,
    gameView: 'story',
    activeWorldEvent: null,
    employedJobId: null,
    appliedJobIds: [],
    rejectedJobIds: [],
    activeInterview: null,
    mystery: { ...INITIAL_MYSTERY },
    gameDay: 1,
    activeDailyEvent: null,
    triggeredDailyEventIds: [],
    relationships: createInitialRelationships(),
    companions: [],
    randomNpcInstances: [],
    combatStats: { ...INITIAL_COMBAT_STATS },
    activeCombat: null,
    storyFlags: [],
    achievedEndings: [],
    storyResumeSceneId: null,
    startedAt: now,
    lastPlayedAt: now,
  }
}

function applyWorldEvent(state: GameState, eventId: string, locationId: string): GameState {
  const location = getLocation(locationId)
  const event = location?.events.find((e) => e.id === eventId)
  if (!event) return state

  let stats = state.stats
  if (event.effects?.length) {
    stats = applyEffects(stats, event.effects)
  }

  let inventory = state.inventory
  if (event.grantItems?.length) {
    inventory = addItems(inventory, event.grantItems)
  }

  let mystery = state.mystery
  if (eventId === 'ec-vampire-hint' && !mystery.unlocked) {
    mystery = { ...mystery, unlocked: true, stage: Math.max(mystery.stage, 1) }
  }

  let relationships = state.relationships
  if (event.meetCharacters?.length) {
    relationships = meetCharacters(relationships, event.meetCharacters)
  }

  return {
    ...state,
    stats,
    inventory,
    mystery,
    relationships,
    activeWorldEvent: { eventId, locationId },
    lastPlayedAt: new Date().toISOString(),
  }
}

export function useGameState() {
  const [screen, setScreen] = useState<GameScreen>('start')
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [canContinue, setCanContinue] = useState(false)
  const [activeNpcId, setActiveNpcId] = useState<string | null>(null)

  useEffect(() => {
    setCanContinue(hasSave())
  }, [])

  const persist = useCallback((state: GameState) => {
    saveGame(state)
    setCanContinue(true)
  }, [])

  const startNewGame = useCallback(() => {
    const state = createNewGame()
    setGameState(state)
    setActiveNpcId(null)
    setScreen('game')
    persist(state)
  }, [persist])

  const continueGame = useCallback(() => {
    const saved = loadGame()
    if (!saved) return
    setGameState(saved)
    setActiveNpcId(null)
    setScreen('game')
  }, [])

  const resetGame = useCallback(() => {
    deleteSave()
    setCanContinue(false)
    setGameState(null)
    setActiveNpcId(null)
    setScreen('start')
  }, [])

  const setGameView = useCallback(
    (view: GameView) => {
      if (!gameState) return

      let storyResumeSceneId = gameState.storyResumeSceneId
      if (
        (gameState.gameView === 'story' || gameState.gameView === 'mystery') &&
        view !== 'story' &&
        view !== 'mystery' &&
        isCampaignSceneId(gameState.currentSceneId)
      ) {
        storyResumeSceneId = gameState.currentSceneId
      }

      const nextState: GameState = {
        ...gameState,
        gameView: view,
        storyResumeSceneId,
        activeWorldEvent: view === 'explore' ? gameState.activeWorldEvent : null,
        activeInterview: view === 'interview' ? gameState.activeInterview : null,
        lastPlayedAt: new Date().toISOString(),
      }
      setActiveNpcId(null)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const travelToLocation = useCallback(
    (locationId: string) => {
      if (!gameState) return

      const connections = getTravelConnections(
        gameState.currentLocationId,
        gameState.mystery.unlockedLocationIds,
      )
      if (!connections.includes(locationId)) return

      const target = getLocation(locationId)
      if (!target) return

      let nextState = advanceGameTime(
        {
          ...gameState,
          currentLocationId: locationId,
          gameView: 'explore',
          activeWorldEvent: null,
        },
        1,
      )

      const event = pickRandomEvent(target.events, nextState.timeOfDay)
      if (event) {
        nextState = applyWorldEvent(nextState, event.id, locationId)
      }

      const { onTravel } = getCompanionBonuses(nextState.companions)
      if (onTravel.length) {
        nextState = {
          ...nextState,
          stats: applyEffects(nextState.stats, onTravel),
        }
      }

      setActiveNpcId(null)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const exploreLocation = useCallback(() => {
    if (!gameState) return

    const location = getLocation(gameState.currentLocationId)
    if (!location) return

    const event = pickRandomEvent(location.events, gameState.timeOfDay)
    if (!event) return

    let nextState = advanceGameTime(gameState, 1)
    nextState = applyWorldEvent(nextState, event.id, location.id)

    if (Math.random() < 0.35) {
      const metIds = nextState.randomNpcInstances.map((n) => n.templateId)
      const npc = generateRandomNpc({
        locationId: location.id,
        gameDay: nextState.gameDay,
        excludeTemplateIds: metIds,
      })
      nextState = {
        ...nextState,
        randomNpcInstances: [...nextState.randomNpcInstances, npc],
      }
    }

    setActiveNpcId(null)
    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const dismissWorldEvent = useCallback(() => {
    if (!gameState) return

    let activeCombat = gameState.activeCombat
    if (gameState.activeWorldEvent) {
      const location = getLocation(gameState.activeWorldEvent.locationId)
      const event = location?.events.find(
        (e) => e.id === gameState.activeWorldEvent?.eventId,
      )
      if (event?.startCombat) {
        activeCombat = startCombat(event.startCombat)
      }
    }

    const nextState: GameState = {
      ...gameState,
      activeWorldEvent: null,
      activeCombat,
      lastPlayedAt: new Date().toISOString(),
    }
    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const talkToNpc = useCallback(
    (npcId: string) => {
      if (!gameState) return

      let stats = gameState.stats

      if (isRandomNpcId(npcId)) {
        const instanceId = getRandomNpcInstanceId(npcId)
        const instance = gameState.randomNpcInstances.find(
          (n) => n.instanceId === instanceId,
        )
        if (!instance) return

        const resolved = resolveGeneratedNpc(instance)
        if (resolved.talkEffects?.length) {
          stats = applyEffects(stats, resolved.talkEffects)
        }
      } else {
        const npc = getNpc(npcId)
        if (!npc) return
        if (npc.talkEffects?.length) {
          stats = applyEffects(stats, npc.talkEffects)
        }
      }

      const nextState = advanceGameTime({ ...gameState, stats }, 1)

      setActiveNpcId(npcId)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const meetRandomNpc = useCallback(() => {
    if (!gameState) return

    const location = getLocation(gameState.currentLocationId)
    if (!location) return

    const atLocation = gameState.randomNpcInstances.filter(
      (n) => n.locationId === location.id && n.gameDay === gameState.gameDay,
    )
    if (atLocation.length >= 3) return

    const metIds = gameState.randomNpcInstances.map((n) => n.templateId)
    const npc = generateRandomNpc({
      locationId: location.id,
      gameDay: gameState.gameDay,
      excludeTemplateIds: metIds,
    })

    const nextState = advanceGameTime({
      ...gameState,
      randomNpcInstances: [...gameState.randomNpcInstances, npc],
    }, 1)

    setActiveNpcId(`${RANDOM_NPC_PREFIX}${npc.instanceId}`)
    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const closeNpcDialogue = useCallback(() => {
    setActiveNpcId(null)
  }, [])

  const openMystery = useCallback(() => {
    if (!gameState) return

    const sceneId = getMysteryResumeScene(gameState.mystery)
    const nextState: GameState = {
      ...gameState,
      gameView: 'mystery',
      currentSceneId: sceneId,
      lastPlayedAt: new Date().toISOString(),
    }

    setActiveNpcId(null)
    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const applyForJob = useCallback(
    (jobId: string) => {
      if (!gameState) return

      const job = getVacancy(jobId)
      if (!job || gameState.employedJobId) return
      if (!meetsJobRequirements(gameState.stats, job.requirements)) return

      const nextState = advanceGameTime(
        {
          ...gameState,
          gameView: 'interview',
          activeInterview: {
            jobId,
            dialogueIndex: 0,
            rolledChance: null,
            success: null,
          },
          appliedJobIds: gameState.appliedJobIds.includes(jobId)
            ? gameState.appliedJobIds
            : [...gameState.appliedJobIds, jobId],
        },
        1,
      )

      setActiveNpcId(null)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const advanceInterview = useCallback(() => {
    if (!gameState?.activeInterview) return

    const nextState: GameState = {
      ...gameState,
      activeInterview: {
        ...gameState.activeInterview,
        dialogueIndex: gameState.activeInterview.dialogueIndex + 1,
      },
      lastPlayedAt: new Date().toISOString(),
    }

    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const finishInterview = useCallback(() => {
    if (!gameState?.activeInterview) return

    const job = getVacancy(gameState.activeInterview.jobId)
    if (!job) return

    const { interviewBonus } = getCompanionBonuses(gameState.companions)
    const chance = calculateSuccessChance(job, gameState.stats, interviewBonus)
    const { success, roll } = rollInterview(chance)

    let stats = gameState.stats
    let employedJobId = gameState.employedJobId
    let rejectedJobIds = gameState.rejectedJobIds

    let mystery = gameState.mystery

    if (success) {
      stats = applyEffects(stats, [
        { stat: 'money', value: Math.round(job.salary * 0.3) },
        { stat: 'mood', value: 15 },
        { stat: 'reputation', value: 8 },
        { stat: 'hunger', value: 5 },
      ])
      employedJobId = job.id
    } else {
      stats = applyEffects(stats, [
        { stat: 'mood', value: -12 },
        { stat: 'reputation', value: -3 },
      ])
      if (!rejectedJobIds.includes(job.id)) {
        rejectedJobIds = [...rejectedJobIds, job.id]
      }

      if (
        !mystery.unlocked &&
        rejectedJobIds.length >= 2 &&
        stats.mood < 50
      ) {
        mystery = { ...mystery, unlocked: true, stage: 1 }
      }
    }

    const nextState: GameState = {
      ...gameState,
      stats,
      employedJobId,
      rejectedJobIds,
      mystery,
      activeInterview: {
        ...gameState.activeInterview,
        rolledChance: roll,
        success,
      },
      lastPlayedAt: new Date().toISOString(),
    }

    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const leaveInterview = useCallback(() => {
    if (!gameState) return

    const nextState: GameState = {
      ...gameState,
      gameView: 'jobs',
      activeInterview: null,
      lastPlayedAt: new Date().toISOString(),
    }

    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const resolveDailyEvent = useCallback(
    (choiceId?: string) => {
      if (!gameState) return
      const nextState = resolveDailyEventState(gameState, choiceId)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const makeChoice = useCallback(
    (choice: Choice) => {
      if (!gameState) return

      const now = new Date().toISOString()
      let stats = gameState.stats

      if (choice.effects?.length) {
        stats = applyEffects(stats, choice.effects)
      }

      let inventory = gameState.inventory
      if (choice.grantItems?.length) {
        inventory = addItems(inventory, choice.grantItems)
      }

      let storyFlags = applyStoryFlagsFromChoice(gameState.storyFlags, choice)

      let targetSceneId = choice.nextSceneId
      let achievedEndings = gameState.achievedEndings

      if (targetSceneId === ENDING_RESOLVER_SCENE_ID) {
        const previewState = {
          ...gameState,
          stats,
          inventory,
          storyFlags,
        }
        const ending = resolveEnding(previewState)
        targetSceneId = `ch10-final-${ending.id}`
        if (!achievedEndings.includes(ending.id)) {
          achievedEndings = [...achievedEndings, ending.id]
        }
      }

      const returnToCity =
        choice.returnToExplore === true || choice.id === 'cross-story'

      if (returnToCity) {
        targetSceneId = gameState.storyResumeSceneId ?? START_SCENE_ID
      }

      const scene = getScene(targetSceneId)
      if (!scene) return

      if (scene.onEnter?.length) {
        stats = applyEffects(stats, scene.onEnter)
      }

      const visitedScenes =
        returnToCity || targetSceneId === RETURN_TO_CITY_SCENE_ID
          ? gameState.visitedScenes
          : gameState.visitedScenes.includes(targetSceneId)
            ? gameState.visitedScenes
            : [...gameState.visitedScenes, targetSceneId]

      const mystery = finalizeMysteryChoice(gameState.mystery, choice)
      const isMysteryScene =
        !returnToCity && choice.nextSceneId.startsWith('mystery-')
      const nextView: GameView = isMysteryScene
        ? 'mystery'
        : gameState.gameView === 'mystery'
          ? 'mystery'
          : 'story'

      let nextState: GameState = {
        ...gameState,
        currentSceneId: targetSceneId,
        stats,
        inventory,
        visitedScenes,
        mystery,
        storyFlags,
        achievedEndings,
        storyResumeSceneId: returnToCity ? null : gameState.storyResumeSceneId,
        gameView: returnToCity ? 'explore' : nextView,
        activeWorldEvent: null,
        lastPlayedAt: now,
      }

      nextState = applyChoiceRelationships(nextState, choice)

      if (choice.startCombat) {
        const combat = startCombat(choice.startCombat)
        if (combat) {
          nextState = { ...nextState, activeCombat: combat, gameView: 'explore' }
        }
      }

      if (choice.id === 'restart' || choice.id === 'restart-chapter') {
        const fresh = createNewGame()
        setGameState(fresh)
        setActiveNpcId(null)
        persist(fresh)
        return
      }

      setActiveNpcId(null)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const useItem = useCallback(
    (itemId: string) => {
      if (!gameState) return

      const definition = getItem(itemId)
      if (!definition?.usable) return

      const slot = gameState.inventory.find((s) => s.itemId === itemId)
      if (!slot || slot.quantity < 1) return

      const now = new Date().toISOString()
      let stats = gameState.stats

      if (definition.useEffects?.length) {
        stats = applyEffects(stats, definition.useEffects)
      }

      const inventory = definition.consumable
        ? removeItem(gameState.inventory, itemId, 1)
        : gameState.inventory

      const nextState: GameState = {
        ...gameState,
        stats,
        inventory,
        lastPlayedAt: now,
      }

      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const handleRelationshipAction = useCallback(
    (characterId: string, action: RelationshipAction) => {
      if (!gameState) return
      let nextState = applyRelationshipAction(gameState, characterId, action)
      if (action === 'betray') {
        nextState = {
          ...nextState,
          gameView: 'story',
          currentSceneId: 'betrayal-fallout',
          visitedScenes: nextState.visitedScenes.includes('betrayal-fallout')
            ? nextState.visitedScenes
            : [...nextState.visitedScenes, 'betrayal-fallout'],
        }
      }
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const handleRecruitCompanion = useCallback(
    (characterId: string) => {
      if (!gameState) return
      const nextState = recruitCompanion(gameState, characterId)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const handleDismissCompanion = useCallback(
    (characterId: string) => {
      if (!gameState) return
      const nextState = dismissCompanion(gameState, characterId)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const startCharacterScene = useCallback(
    (sceneId: string) => {
      if (!gameState) return
      const resumeId =
        gameState.storyResumeSceneId ??
        (isCampaignSceneId(gameState.currentSceneId)
          ? gameState.currentSceneId
          : START_SCENE_ID)

      const nextState: GameState = {
        ...gameState,
        storyResumeSceneId: resumeId,
        gameView: 'story',
        currentSceneId: sceneId,
        visitedScenes: gameState.visitedScenes.includes(sceneId)
          ? gameState.visitedScenes
          : [...gameState.visitedScenes, sceneId],
        lastPlayedAt: new Date().toISOString(),
      }
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const useCombatAbility = useCallback(
    (abilityId: string) => {
      if (!gameState) return
      const nextState = applyAbility(gameState, abilityId)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const useCombatAction = useCallback(
    (actionId: UnconventionalActionId) => {
      if (!gameState) return
      const nextState = applyUnconventionalAction(gameState, actionId)
      setGameState(nextState)
      persist(nextState)
    },
    [gameState, persist],
  )

  const endCombat = useCallback(() => {
    if (!gameState) return
    const nextState = closeCombat(gameState)
    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  const startRandomCombat = useCallback(() => {
    if (!gameState || gameState.activeCombat) return
    const encounter = COMBAT_ENCOUNTERS[Math.floor(Math.random() * COMBAT_ENCOUNTERS.length)]
    if (!encounter) return
    const combat = startCombat(encounter.id)
    if (!combat) return
    const nextState = advanceGameTime({
      ...gameState,
      activeCombat: combat,
    }, 1)
    setGameState(nextState)
    persist(nextState)
  }, [gameState, persist])

  return {
    screen,
    gameState,
    canContinue,
    activeNpcId,
    startNewGame,
    continueGame,
    resetGame,
    makeChoice,
    useItem,
    setGameView,
    travelToLocation,
    exploreLocation,
    dismissWorldEvent,
    talkToNpc,
    closeNpcDialogue,
    applyForJob,
    advanceInterview,
    finishInterview,
    leaveInterview,
    openMystery,
    resolveDailyEvent,
    handleRelationshipAction,
    handleRecruitCompanion,
    handleDismissCompanion,
    startCharacterScene,
    meetRandomNpc,
    useCombatAbility,
    useCombatAction,
    endCombat,
    startRandomCombat,
  }
}
