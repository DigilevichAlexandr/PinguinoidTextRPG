export interface MysteryState {
  /** Расследование доступно */
  unlocked: boolean
  /** Этап расследования (0–6) */
  stage: number
  /** Найденные улики (id) */
  cluesFound: string[]
  /** Разблокированные скрытые локации */
  unlockedLocationIds: string[]
  /** Встреченные тайные персонажи */
  metSecretNpcIds: string[]
  /** Вступил в Орден */
  orderJoined: boolean
  /** Энерговампир разоблачён */
  vampireRevealed: boolean
  /** Дело закрыто */
  completed: boolean
}

export interface SecretNpc {
  id: string
  name: string
  codename: string
  description: string
  greeting: string
  locationId: string
}

export interface ClueDefinition {
  id: string
  name: string
  description: string
}
