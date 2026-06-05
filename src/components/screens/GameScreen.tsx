import { getChapterBySceneId } from '../../data/chapters'
import { getVacancy } from '../../data/jobs'
import { getLocation } from '../../data/world'
import { getScene } from '../../data/scenes'
import type { Choice, GameState } from '../../types/game'
import type { GameView } from '../../types/world'
import { InventoryPanel } from '../game/InventoryPanel'
import { SceneView } from '../game/SceneView'
import { StatsPanel } from '../game/StatsPanel'
import { InterviewView } from '../jobs/InterviewView'
import { JobBoard } from '../jobs/JobBoard'
import { CombatStatsPanel } from '../combat/CombatStatsPanel'
import { CharacterPanel } from '../characters/CharacterPanel'
import { CompanionsBar } from '../characters/CompanionsBar'
import { EncyclopediaView } from '../lore/EncyclopediaView'
import { InvestigationPanel } from '../mystery/InvestigationPanel'
import { CityMap } from '../world/CityMap'
import { LocationView } from '../world/LocationView'
import { NpcDialogue } from '../world/NpcDialogue'
import { TimeDisplay } from '../world/TimeDisplay'
import { getCompanionBonuses } from '../../utils/relationships'
import type { RelationshipAction } from '../../types/character'

interface GameScreenProps {
  gameState: GameState
  activeNpcId: string | null
  onChoose: (choice: Choice) => void
  onUseItem: (itemId: string) => void
  onSetGameView: (view: GameView) => void
  onOpenMystery: () => void
  onTravel: (locationId: string) => void
  onExplore: () => void
  onDismissEvent: () => void
  onTalkToNpc: (npcId: string) => void
  onCloseNpcDialogue: () => void
  onApplyJob: (jobId: string) => void
  onAdvanceInterview: () => void
  onFinishInterview: () => void
  onLeaveInterview: () => void
  onReset: () => void
  onRelationshipAction: (characterId: string, action: RelationshipAction) => void
  onRecruitCompanion: (characterId: string) => void
  onDismissCompanion: (characterId: string) => void
  onStartCharacterScene: (sceneId: string) => void
  onMeetRandomNpc: () => void
  onStartRandomCombat: () => void
}

const BASE_TABS: { id: GameView; label: string }[] = [
  { id: 'story', label: 'Сюжет' },
  { id: 'explore', label: 'Город' },
  { id: 'characters', label: 'Персонажи' },
  { id: 'jobs', label: 'Работа' },
  { id: 'lore', label: 'Лор' },
]

export function GameScreen({
  gameState,
  activeNpcId,
  onChoose,
  onUseItem,
  onSetGameView,
  onOpenMystery,
  onTravel,
  onExplore,
  onDismissEvent,
  onTalkToNpc,
  onCloseNpcDialogue,
  onApplyJob,
  onAdvanceInterview,
  onFinishInterview,
  onLeaveInterview,
  onReset,
  onRelationshipAction,
  onRecruitCompanion,
  onDismissCompanion,
  onStartCharacterScene,
  onMeetRandomNpc,
  onStartRandomCombat,
}: GameScreenProps) {
  const scene = getScene(gameState.currentSceneId)
  const chapter = getChapterBySceneId(gameState.currentSceneId)
  const location = getLocation(gameState.currentLocationId)
  const employed = gameState.employedJobId
    ? getVacancy(gameState.employedJobId)
    : null

  const tabs = gameState.mystery.unlocked
    ? [...BASE_TABS, { id: 'mystery' as GameView, label: 'Тайна' }]
    : BASE_TABS

  const activeEvent = gameState.activeWorldEvent
    ? location?.events.find((e) => e.id === gameState.activeWorldEvent?.eventId) ?? null
    : null

  const showInterview =
    gameState.gameView === 'interview' && gameState.activeInterview
  const showLore = gameState.gameView === 'lore'
  const showCharacters = gameState.gameView === 'characters'
  const showJobs = gameState.gameView === 'jobs' && !showInterview
  const companionBonus = getCompanionBonuses(gameState.companions)
  const showMystery = gameState.gameView === 'mystery' && scene && !activeNpcId
  const showStory = gameState.gameView === 'story' && scene && !activeNpcId
  const showExplore = gameState.gameView === 'explore' && !activeNpcId
  const showNpc = activeNpcId !== null

  const handleTab = (view: GameView) => {
    if (view === 'mystery') {
      onOpenMystery()
    } else {
      onSetGameView(view)
    }
  }

  return (
    <div className="min-h-screen p-4 md:p-6">
      <header className="mx-auto mb-6 flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src="/penguin.svg" alt="" className="h-8 w-8" />
          <span className="font-semibold text-ice-200">Пингвиноид</span>
          {employed && (
            <span className="hidden text-xs text-emerald-400 sm:inline">
              💼 {employed.title}
            </span>
          )}
          {gameState.mystery.unlocked && !gameState.mystery.completed && (
            <span className="hidden text-xs text-purple-400 sm:inline">
              🔮 Расследование
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-testid={`tab-${tab.id}`}
              onClick={() => handleTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-sm transition ${
                gameState.gameView === tab.id
                  ? tab.id === 'mystery'
                    ? 'bg-purple-900/60 text-purple-100'
                    : 'bg-ice-800/60 text-ice-100'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onReset}
            className="text-sm text-slate-500 transition hover:text-slate-300"
          >
            В меню
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[260px_1fr]">
        <div className="space-y-4">
          <TimeDisplay timeOfDay={gameState.timeOfDay} gameDay={gameState.gameDay} />
          {chapter && (gameState.gameView === 'story' || gameState.gameView === 'mystery') && (
            <div className="rounded-xl border border-ice-800/40 bg-ice-900/30 px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Глава {chapter.number}
              </p>
              <p className="text-sm font-medium text-ice-200">{chapter.title}</p>
            </div>
          )}
          <InvestigationPanel
            mystery={gameState.mystery}
            onOpenMystery={onOpenMystery}
          />
          {gameState.gameView !== 'jobs' &&
            gameState.gameView !== 'interview' &&
            gameState.gameView !== 'lore' && (
              <CityMap
                currentLocationId={gameState.currentLocationId}
                unlockedHiddenIds={gameState.mystery.unlockedLocationIds}
                onTravel={onTravel}
              />
            )}
          <CompanionsBar companionIds={gameState.companions} />
          <CombatStatsPanel stats={gameState.combatStats} />
          <StatsPanel stats={gameState.stats} />
          <InventoryPanel
            inventory={gameState.inventory}
            onUseItem={onUseItem}
          />
        </div>

        {showNpc && (
          <NpcDialogue
            npcId={activeNpcId!}
            gameState={gameState}
            onClose={onCloseNpcDialogue}
          />
        )}

        {showStory && (
          <SceneView
            scene={scene!}
            stats={gameState.stats}
            inventory={gameState.inventory}
            mystery={gameState.mystery}
            relationships={gameState.relationships}
            companions={gameState.companions}
            storyFlags={gameState.storyFlags}
            onChoose={onChoose}
          />
        )}

        {showMystery && (
          <SceneView
            scene={scene!}
            stats={gameState.stats}
            inventory={gameState.inventory}
            mystery={gameState.mystery}
            relationships={gameState.relationships}
            companions={gameState.companions}
            storyFlags={gameState.storyFlags}
            onChoose={onChoose}
          />
        )}

        {showCharacters && (
          <CharacterPanel
            gameState={gameState}
            onRelationshipAction={onRelationshipAction}
            onRecruitCompanion={onRecruitCompanion}
            onDismissCompanion={onDismissCompanion}
            onStartScene={onStartCharacterScene}
          />
        )}

        {showExplore && (
          <LocationView
            gameState={gameState}
            activeEvent={activeEvent}
            onTalkToNpc={onTalkToNpc}
            onDismissEvent={onDismissEvent}
            onExplore={onExplore}
            onMeetRandomNpc={onMeetRandomNpc}
            onStartRandomCombat={onStartRandomCombat}
          />
        )}

        {showJobs && (
          <JobBoard
            stats={gameState.stats}
            employedJobId={gameState.employedJobId}
            appliedJobIds={gameState.appliedJobIds}
            rejectedJobIds={gameState.rejectedJobIds}
            companionInterviewBonus={companionBonus.interviewBonus}
            onApply={onApplyJob}
          />
        )}

        {showInterview && (
          <InterviewView
            interview={gameState.activeInterview!}
            stats={gameState.stats}
            companionInterviewBonus={companionBonus.interviewBonus}
            onNextDialogue={onAdvanceInterview}
            onFinish={onFinishInterview}
            onLeave={onLeaveInterview}
          />
        )}

        {showLore && <EncyclopediaView />}

        {!showStory &&
          !showMystery &&
          !showExplore &&
          !showCharacters &&
          !showJobs &&
          !showLore &&
          !showInterview &&
          !showNpc && (
            <div className="flex items-center justify-center rounded-xl border border-ice-800/50 bg-slate-900/60 p-6">
              <p className="text-slate-400">
                Выберите режим: Сюжет, Город, Работа
                {gameState.mystery.unlocked ? ' или Тайна' : ''}.
              </p>
            </div>
          )}
      </main>
    </div>
  )
}
