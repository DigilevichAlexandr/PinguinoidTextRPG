import { createInitialBusinessState } from '../constants/business'
import { BUSINESS_SAVE_KEY } from '../constants/business'
import type { BusinessState } from '../types/business'

function normalize(raw: Partial<BusinessState> & { started: boolean }): BusinessState {
  const base = createInitialBusinessState()
  return {
    ...base,
    ...raw,
    businesses: { ...base.businesses, ...raw.businesses },
    workers: raw.workers ?? [],
    eventLog: raw.eventLog ?? base.eventLog,
    startedAt: raw.startedAt ?? base.startedAt,
    lastPlayedAt: raw.lastPlayedAt ?? new Date().toISOString(),
  }
}

export function hasBusinessSave(): boolean {
  try {
    return localStorage.getItem(BUSINESS_SAVE_KEY) !== null
  } catch {
    return false
  }
}

export function loadBusiness(): BusinessState | null {
  try {
    const raw = localStorage.getItem(BUSINESS_SAVE_KEY)
    if (!raw) return null
    return normalize(JSON.parse(raw) as Partial<BusinessState> & { started: boolean })
  } catch {
    return null
  }
}

export function saveBusiness(state: BusinessState): void {
  try {
    localStorage.setItem(BUSINESS_SAVE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

export function deleteBusinessSave(): void {
  try {
    localStorage.removeItem(BUSINESS_SAVE_KEY)
  } catch {
    // ignore
  }
}
