import { useCallback, useEffect, useState } from 'react'
import { createInitialBusinessState } from '../constants/business'
import {
  deleteBusinessSave,
  hasBusinessSave,
  loadBusiness,
  saveBusiness,
} from '../services/businessStorage'
import type { BusinessState } from '../types/business'
import type { BusinessTypeId } from '../types/business'
import {
  advanceBusinessDay,
  assignWorker,
  defendAgainstCarrot,
  dismissSabotage,
  fireBusinessWorker,
  hireBusinessWorker,
  openOrUpgradeBusiness,
} from '../utils/business'

export function useBusinessState() {
  const [businessScreen, setBusinessScreen] = useState<'idle' | 'business'>('idle')
  const [businessState, setBusinessState] = useState<BusinessState | null>(null)
  const [canContinueBusiness, setCanContinueBusiness] = useState(false)

  useEffect(() => {
    setCanContinueBusiness(hasBusinessSave())
  }, [])

  const persist = useCallback((state: BusinessState) => {
    saveBusiness(state)
    setCanContinueBusiness(true)
  }, [])

  const startNewBusiness = useCallback(() => {
    const state = createInitialBusinessState()
    setBusinessState(state)
    setBusinessScreen('business')
    persist(state)
  }, [persist])

  const continueBusiness = useCallback(() => {
    const saved = loadBusiness()
    if (!saved) return
    setBusinessState(saved)
    setBusinessScreen('business')
  }, [])

  const exitBusiness = useCallback(() => {
    setBusinessScreen('idle')
    setBusinessState(null)
  }, [])

  const resetBusiness = useCallback(() => {
    deleteBusinessSave()
    setCanContinueBusiness(false)
    setBusinessState(null)
    setBusinessScreen('idle')
  }, [])

  const action = useCallback(
    (fn: (s: BusinessState) => BusinessState) => {
      if (!businessState) return
      const next = fn(businessState)
      setBusinessState(next)
      persist(next)
    },
    [businessState, persist],
  )

  return {
    businessScreen,
    businessState,
    canContinueBusiness,
    startNewBusiness,
    continueBusiness,
    exitBusiness,
    resetBusiness,
    endBusinessDay: () => action(advanceBusinessDay),
    openBusiness: (id: BusinessTypeId) => action((s) => openOrUpgradeBusiness(s, id)),
    hireWorker: () => action(hireBusinessWorker),
    fireWorker: (id: string) => action((s) => fireBusinessWorker(s, id)),
    assignWorker: (workerId: string, bizId: BusinessTypeId | null) =>
      action((s) => assignWorker(s, workerId, bizId)),
    defendCarrot: () => action(defendAgainstCarrot),
    dismissSabotage: () => action(dismissSabotage),
  }
}
