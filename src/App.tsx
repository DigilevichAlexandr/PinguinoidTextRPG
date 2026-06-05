import { MusicToggle } from './components/audio/MusicToggle'
import { CombatView } from './components/combat/CombatView'
import { DailyEventView } from './components/events/DailyEventView'
import { BusinessScreen } from './components/business/BusinessScreen'
import { FarmScreen } from './components/farm/FarmScreen'
import { GameScreen } from './components/screens/GameScreen'
import { StartScreen } from './components/screens/StartScreen'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { useBusinessState } from './hooks/useBusinessState'
import { useFarmState } from './hooks/useFarmState'
import { useGameState } from './hooks/useGameState'

export default function App() {
  const { enabled: musicEnabled, toggle: toggleMusic } = useBackgroundMusic()
  const {
    screen,
    gameState,
    canContinue,
    startNewGame,
    continueGame,
    resetGame,
    makeChoice,
    useItem,
    activeNpcId,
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
  } = useGameState()

  const {
    farmScreen,
    farmState,
    canContinueFarm,
    startNewFarm,
    continueFarm,
    exitFarm,
    resetFarm,
    endDay,
    plantAll,
    waterAll,
    harvestAll,
    sellBatat,
    buySeeds,
    hireWorker,
    fireWorker,
    buyUpgrade,
    dismissDisaster,
  } = useFarmState()

  const {
    businessScreen,
    businessState,
    canContinueBusiness,
    startNewBusiness,
    continueBusiness,
    exitBusiness,
    resetBusiness,
    endBusinessDay,
    openBusiness,
    hireWorker: hireBusinessWorker,
    fireWorker: fireBusinessWorker,
    assignWorker,
    defendCarrot,
    dismissSabotage,
  } = useBusinessState()

  const inSideMode = farmScreen !== 'idle' || businessScreen !== 'idle'
  const showStart = screen === 'start' && !inSideMode
  const showRpg = screen === 'game' && !inSideMode
  const showFarm = farmScreen === 'farm' && farmState
  const showBusiness = businessScreen === 'business' && businessState

  return (
    <>
      {showStart && (
        <StartScreen
          canContinue={canContinue}
          canContinueFarm={canContinueFarm}
          onNewGame={startNewGame}
          onContinue={continueGame}
          onNewFarm={startNewFarm}
          onContinueFarm={continueFarm}
          canContinueBusiness={canContinueBusiness}
          onNewBusiness={startNewBusiness}
          onContinueBusiness={continueBusiness}
        />
      )}

      {showBusiness && (
        <BusinessScreen
          state={businessState}
          onOpenBusiness={openBusiness}
          onHire={hireBusinessWorker}
          onFire={fireBusinessWorker}
          onAssign={assignWorker}
          onEndDay={endBusinessDay}
          onDefend={defendCarrot}
          onDismissSabotage={dismissSabotage}
          onExit={exitBusiness}
          onReset={resetBusiness}
        />
      )}

      {showFarm && (
        <FarmScreen
          state={farmState}
          onPlantAll={plantAll}
          onWaterAll={waterAll}
          onHarvestAll={harvestAll}
          onSell={sellBatat}
          onBuySeeds={buySeeds}
          onHire={hireWorker}
          onFire={fireWorker}
          onUpgrade={buyUpgrade}
          onEndDay={endDay}
          onDismissDisaster={dismissDisaster}
          onExit={exitFarm}
          onReset={resetFarm}
        />
      )}

      {showRpg && gameState && (
        <GameScreen
          gameState={gameState}
          activeNpcId={activeNpcId}
          onChoose={makeChoice}
          onUseItem={useItem}
          onSetGameView={setGameView}
          onOpenMystery={openMystery}
          onTravel={travelToLocation}
          onExplore={exploreLocation}
          onDismissEvent={dismissWorldEvent}
          onTalkToNpc={talkToNpc}
          onCloseNpcDialogue={closeNpcDialogue}
          onApplyJob={applyForJob}
          onAdvanceInterview={advanceInterview}
          onFinishInterview={finishInterview}
          onLeaveInterview={leaveInterview}
          onReset={resetGame}
          onRelationshipAction={handleRelationshipAction}
          onRecruitCompanion={handleRecruitCompanion}
          onDismissCompanion={handleDismissCompanion}
          onStartCharacterScene={startCharacterScene}
          onMeetRandomNpc={meetRandomNpc}
          onStartRandomCombat={startRandomCombat}
        />
      )}

      {showRpg && gameState?.activeCombat && (
        <CombatView
          gameState={gameState}
          onUseAbility={useCombatAbility}
          onUnconventional={useCombatAction}
          onClose={endCombat}
        />
      )}

      {showRpg && gameState?.activeDailyEvent && (
        <DailyEventView
          activeEvent={gameState.activeDailyEvent}
          gameDay={gameState.gameDay}
          companions={gameState.companions}
          onChoice={resolveDailyEvent}
        />
      )}

      <MusicToggle enabled={musicEnabled} onToggle={toggleMusic} />
    </>
  )
}
