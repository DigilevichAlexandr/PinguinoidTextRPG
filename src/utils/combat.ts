import {
  FORM_BONUSES,
  MAX_PLAYER_RESOLVE,
  MAX_TENSION,
} from '../constants/combat'
import { getAbility, getEncounter } from '../data/combat'
import type { GameState } from '../types/game'
import type {
  ActiveCombat,
  CombatAbility,
  CombatStats,
  CombatStatKey,
  CombatWinType,
  UnconventionalActionId,
} from '../types/combat'
import { applyEffects } from './stats'

function getEffectiveStat(
  stats: CombatStats,
  stat: CombatStatKey,
  form: ActiveCombat['form'],
): number {
  const bonus = FORM_BONUSES[form][stat]
  return stats[stat] + bonus
}

function rollChance(chance: number): boolean {
  return Math.random() * 100 < chance
}

function pickMessage(messages: string[]): string {
  return messages[Math.floor(Math.random() * messages.length)]!
}

function calcChance(
  base: number,
  stat: number,
  resistance: number,
): number {
  return Math.min(92, Math.max(8, base + stat * 2.2 - resistance))
}

export function startCombat(encounterId: string): ActiveCombat | null {
  const encounter = getEncounter(encounterId)
  if (!encounter) return null

  const intro = Array.isArray(encounter.intro)
    ? encounter.intro.join(' ')
    : encounter.intro

  return {
    encounterId,
    enemyName: encounter.enemyName,
    enemyDescription: encounter.enemyDescription,
    tension: encounter.initialTension,
    playerResolve: MAX_PLAYER_RESOLVE,
    turn: 1,
    log: [intro, `Противник: ${encounter.enemyName}. Напряжение: ${encounter.initialTension}%.`],
    status: 'active',
    form: 'penguin',
  }
}

function checkVictory(
  combat: ActiveCombat,
  winType: CombatWinType,
): ActiveCombat {
  if (combat.tension <= 0) {
    return {
      ...combat,
      tension: 0,
      status: 'won',
      winType,
      log: [...combat.log, '🎉 Противник успокоен. Бой решён без насилия.'],
    }
  }
  return combat
}

function checkDefeat(combat: ActiveCombat): ActiveCombat {
  if (combat.playerResolve <= 0) {
    return {
      ...combat,
      playerResolve: 0,
      status: 'lost',
      log: [...combat.log, '💨 Вы выдержали до предела и отступили. Враг остался недоволен, но жив.'],
    }
  }
  return combat
}

export function applyAbility(
  state: GameState,
  abilityId: string,
): GameState {
  if (!state.activeCombat || state.activeCombat.status !== 'active') return state

  const ability = getAbility(abilityId)
  const encounter = getEncounter(state.activeCombat.encounterId)
  if (!ability || !encounter) return state

  let combat = { ...state.activeCombat, turn: state.activeCombat.turn + 1 }

  if (ability.id === 'transform-beast') {
    combat = { ...combat, form: 'beast' }
  } else if (ability.id === 'transform-human') {
    combat = { ...combat, form: 'human' }
  }

  const stat = getEffectiveStat(state.combatStats, ability.primaryStat, combat.form)
  const chance = calcChance(ability.baseChance, stat, encounter.resistance)
  const success = rollChance(chance)

  if (success) {
    const msg = pickMessage(ability.successMessages)
    combat = {
      ...combat,
      tension: combat.tension - ability.tensionReduction,
      log: [...combat.log, `✓ ${ability.name}: ${msg}`],
    }
    combat = checkVictory(combat, ability.winType)
  } else {
    const msg = pickMessage(ability.failMessages)
    combat = {
      ...combat,
      playerResolve: combat.playerResolve - ability.willCost,
      tension: Math.min(MAX_TENSION, combat.tension + 5),
      log: [...combat.log, `✗ ${ability.name}: ${msg} (воля −${ability.willCost})`],
    }
    combat = checkDefeat(combat)
  }

  return finishCombatIfDone({ ...state, activeCombat: combat })
}

const UNCONVENTIONAL_ACTIONS: Record<
  UnconventionalActionId,
  { stat: CombatStatKey; base: number; reduction: number; willCost: number; win: CombatWinType; label: string }
> = {
  persuade: {
    stat: 'charisma',
    base: 48,
    reduction: 20,
    willCost: 6,
    win: 'persuade',
    label: 'Убедить',
  },
  distract: {
    stat: 'agility',
    base: 50,
    reduction: 18,
    willCost: 4,
    win: 'distract',
    label: 'Отвлечь',
  },
  confuse: {
    stat: 'intelligence',
    base: 46,
    reduction: 22,
    willCost: 7,
    win: 'confuse',
    label: 'Запутать',
  },
  befriend: {
    stat: 'charisma',
    base: 44,
    reduction: 25,
    willCost: 5,
    win: 'befriend',
    label: 'Подружиться',
  },
  flee: {
    stat: 'agility',
    base: 55,
    reduction: 0,
    willCost: 0,
    win: 'escape',
    label: 'Сбежать',
  },
}

export function applyUnconventionalAction(
  state: GameState,
  actionId: UnconventionalActionId,
): GameState {
  if (!state.activeCombat || state.activeCombat.status !== 'active') return state

  const action = UNCONVENTIONAL_ACTIONS[actionId]
  const encounter = getEncounter(state.activeCombat.encounterId)
  if (!action || !encounter) return state

  let combat = { ...state.activeCombat, turn: state.activeCombat.turn + 1 }

  if (actionId === 'flee') {
    const stat = getEffectiveStat(state.combatStats, action.stat, combat.form)
    const success = rollChance(calcChance(action.base, stat, encounter.resistance - 5))
    if (success) {
      combat = {
        ...combat,
        status: 'escaped',
        winType: 'escape',
        log: [...combat.log, '🏃 Вы сбежали красиво. Никто не пострадал. Особенно враг.'],
      }
    } else {
      combat = {
        ...combat,
        playerResolve: combat.playerResolve - 10,
        tension: Math.min(MAX_TENSION, combat.tension + 8),
        log: [...combat.log, '✗ Побег не удался. Напряжение выросло.'],
      }
      combat = checkDefeat(combat)
    }
    return finishCombatIfDone({ ...state, activeCombat: combat })
  }

  const stat = getEffectiveStat(state.combatStats, action.stat, combat.form)
  const bonus = encounter.preferredWin === action.win ? 8 : 0
  const success = rollChance(calcChance(action.base + bonus, stat, encounter.resistance))

  if (success) {
    combat = {
      ...combat,
      tension: combat.tension - action.reduction,
      log: [...combat.log, `✓ ${action.label}: сработало нестандартное решение.`],
    }
    combat = checkVictory(combat, action.win)
  } else {
    combat = {
      ...combat,
      playerResolve: combat.playerResolve - action.willCost,
      tension: Math.min(MAX_TENSION, combat.tension + 6),
      log: [...combat.log, `✗ ${action.label}: не вышло. Воля −${action.willCost}.`],
    }
    combat = checkDefeat(combat)
  }

  return finishCombatIfDone({ ...state, activeCombat: combat })
}

function finishCombatIfDone(state: GameState): GameState {
  const combat = state.activeCombat
  if (!combat || combat.status === 'active') {
    return { ...state, lastPlayedAt: new Date().toISOString() }
  }

  const encounter = getEncounter(combat.encounterId)
  let stats = state.stats

  if ((combat.status === 'won' || combat.status === 'escaped') && encounter?.rewards) {
    stats = applyEffects(stats, encounter.rewards)
  }

  if (combat.status === 'lost') {
    stats = applyEffects(stats, [
      { stat: 'mood', value: -5 },
      { stat: 'health', value: -3 },
    ])
  }

  return {
    ...state,
    stats,
    lastPlayedAt: new Date().toISOString(),
  }
}

export function closeCombat(state: GameState): GameState {
  return {
    ...state,
    activeCombat: null,
    lastPlayedAt: new Date().toISOString(),
  }
}

export function getWinTypeLabel(winType?: CombatWinType): string {
  const labels: Record<CombatWinType, string> = {
    pacify: 'Успокоение',
    persuade: 'Убеждение',
    distract: 'Отвлечение',
    confuse: 'Запутывание',
    befriend: 'Дружба',
    escape: 'Побег',
  }
  return winType ? labels[winType] : ''
}

export function getUnconventionalActions(): {
  id: UnconventionalActionId
  label: string
}[] {
  return Object.entries(UNCONVENTIONAL_ACTIONS).map(([id, a]) => ({
    id: id as UnconventionalActionId,
    label: a.label,
  }))
}

export function describeAbility(ability: CombatAbility, stats: CombatStats, form: ActiveCombat['form']): string {
  const stat = getEffectiveStat(stats, ability.primaryStat, form)
  return `${ability.primaryStat} ${stat}`
}
