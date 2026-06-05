import type { StatEffect } from './game'

export type NpcAttitudeId =
  | 'friendly'
  | 'neutral'
  | 'suspicious'
  | 'hostile'
  | 'admiring'
  | 'pitying'
  | 'weird'
  | 'professional'

export interface NpcAttitude {
  id: NpcAttitudeId
  label: string
  description: string
  talkEffects?: StatEffect[]
}

/** Шаблон для генерации — расширяемый реестр */
export interface RandomNpcTemplate {
  id: string
  name: string
  profession: string
  attitude: NpcAttitudeId
  dialogues: string[]
}

/** Сгенерированный экземпляр NPC в игре */
export interface GeneratedRandomNpc {
  instanceId: string
  templateId: string
  name: string
  profession: string
  attitude: NpcAttitudeId
  dialogue: string
  locationId: string
  gameDay: number
  metAt: string
}
