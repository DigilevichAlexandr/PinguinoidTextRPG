import { useCallback, useEffect, useState } from 'react'
import { createInitialFarmState } from '../constants/farm'
import {
  deleteFarmSave,
  hasFarmSave,
  loadFarm,
  saveFarm,
} from '../services/farmStorage'
import type { FarmState } from '../types/farm'
import type { FarmWorkerType } from '../types/farm'
import {
  advanceFarmDay,
  buySeeds,
  buyUpgrade,
  dismissFarmDisaster,
  fireWorker,
  harvestAll,
  hireWorker,
  plantAll,
  sellBatat,
  waterAll,
} from '../utils/farm'

export type AppScreen = 'start' | 'game' | 'farm'

export function useFarmState() {
  const [farmScreen, setFarmScreen] = useState<'idle' | 'farm'>('idle')
  const [farmState, setFarmState] = useState<FarmState | null>(null)
  const [canContinueFarm, setCanContinueFarm] = useState(false)

  useEffect(() => {
    setCanContinueFarm(hasFarmSave())
  }, [])

  const persist = useCallback((state: FarmState) => {
    saveFarm(state)
    setCanContinueFarm(true)
  }, [])

  const startNewFarm = useCallback(() => {
    const state = createInitialFarmState()
    setFarmState(state)
    setFarmScreen('farm')
    persist(state)
  }, [persist])

  const continueFarm = useCallback(() => {
    const saved = loadFarm()
    if (!saved) return
    setFarmState(saved)
    setFarmScreen('farm')
  }, [])

  const exitFarm = useCallback(() => {
    setFarmScreen('idle')
    setFarmState(null)
  }, [])

  const resetFarm = useCallback(() => {
    deleteFarmSave()
    setCanContinueFarm(false)
    setFarmState(null)
    setFarmScreen('idle')
  }, [])

  const endDay = useCallback(() => {
    if (!farmState) return
    const next = advanceFarmDay(farmState)
    setFarmState(next)
    persist(next)
  }, [farmState, persist])

  const action = useCallback(
    (fn: (s: FarmState) => FarmState) => {
      if (!farmState) return
      const next = fn(farmState)
      setFarmState(next)
      persist(next)
    },
    [farmState, persist],
  )

  return {
    farmScreen,
    farmState,
    canContinueFarm,
    startNewFarm,
    continueFarm,
    exitFarm,
    resetFarm,
    endDay,
    plantAll: () => action(plantAll),
    waterAll: () => action(waterAll),
    harvestAll: () => action(harvestAll),
    sellBatat: (n: number) => action((s) => sellBatat(s, n)),
    buySeeds: (n: number) => action((s) => buySeeds(s, n)),
    hireWorker: (t: FarmWorkerType) => action((s) => hireWorker(s, t)),
    fireWorker: (id: string) => action((s) => fireWorker(s, id)),
    buyUpgrade: (id: string) => action((s) => buyUpgrade(s, id)),
    dismissDisaster: () => action(dismissFarmDisaster),
  }
}
