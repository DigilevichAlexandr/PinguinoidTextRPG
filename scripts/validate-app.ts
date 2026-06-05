/**
 * Комплексная проверка Pinguinoid Text RPG без UI.
 * Запуск: npx tsx scripts/validate-app.ts
 */
import { chapters } from '../src/data/chapters'
import { MAIN_CHARACTERS } from '../src/data/characters/mainCharacters'
import { COMBAT_ENCOUNTERS } from '../src/data/combat/encounters'
import { CHOICE_STORY_FLAGS } from '../src/data/story/choiceFlags'
import { ENDING_RESOLVER_SCENE_ID, STORY_ENDINGS } from '../src/data/story/endings'
import { SCENE_STORY_FLAGS } from '../src/data/story/sceneFlags'
import { scenesById, START_SCENE_ID } from '../src/data/scenes'
import { createInitialFarmState } from '../src/constants/farm'
import { createInitialBusinessState } from '../src/constants/business'
import { INITIAL_STATS } from '../src/constants/stats'
import { INITIAL_MYSTERY } from '../src/constants/mystery'
import { START_LOCATION_ID } from '../src/constants/time'
import { generateRandomNpc } from '../src/services/randomNpcGenerator'
import { resolveEnding } from '../src/utils/endings'
import { startCombat, applyUnconventionalAction } from '../src/utils/combat'
import { plantAll, waterAll, harvestAll, advanceFarmDay } from '../src/utils/farm'
import {
  openOrUpgradeBusiness,
  advanceBusinessDay,
  assignWorker,
  hireBusinessWorker,
} from '../src/utils/business'
import { createInitialRelationships } from '../src/utils/relationships'
import { CHARACTER_SCENES } from '../src/data/characters/storyScenes'
import { RETURN_TO_CITY_SCENE_ID } from '../src/constants/story'
import type { GameState } from '../src/types/game'

const SKIP_TARGETS = new Set([ENDING_RESOLVER_SCENE_ID, 'wake-up', 'betrayal-fallout'])

let passed = 0
let failed = 0

function ok(name: string) {
  passed++
  console.log(`  ✓ ${name}`)
}

function fail(name: string, detail: string) {
  failed++
  console.error(`  ✗ ${name}: ${detail}`)
}

function assert(condition: boolean, name: string, detail: string) {
  if (condition) ok(name)
  else fail(name, detail)
}

function baseState(overrides: Partial<GameState> = {}): GameState {
  const now = new Date().toISOString()
  return {
    started: true,
    currentSceneId: START_SCENE_ID,
    stats: { ...INITIAL_STATS },
    inventory: [],
    visitedScenes: [],
    currentLocationId: START_LOCATION_ID,
    timeOfDay: 'morning',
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
    combatStats: {
      charisma: 10,
      logic: 10,
      empathy: 10,
      stubbornness: 10,
      weirdness: 10,
      resolve: 50,
    },
    activeCombat: null,
    storyFlags: [],
    achievedEndings: [],
    startedAt: now,
    lastPlayedAt: now,
    ...overrides,
  }
}

function section(title: string) {
  console.log(`\n▶ ${title}`)
}

// ─── 1. Сборка данных ───────────────────────────────────────────────
section('Структура сюжета')
assert(chapters.length === 10, '10 глав storyArc', `найдено ${chapters.length}`)
assert(!!scenesById[START_SCENE_ID], `Стартовая сцена ${START_SCENE_ID}`, 'не найдена')
assert(STORY_ENDINGS.length >= 15, 'Минимум 15 концовок', `найдено ${STORY_ENDINGS.length}`)

for (const ch of chapters) {
  assert(
    scenesById[ch.startSceneId] !== undefined,
    `Глава ${ch.number}: старт ${ch.startSceneId}`,
    'сцена отсутствует',
  )
}

// ─── 2. Граф сцен ─────────────────────────────────────────────────────
section('Граф сцен и ссылок')
const allScenes = Object.values(scenesById)
const brokenLinks: string[] = []
const allChoiceIds = new Set<string>()

for (const scene of allScenes) {
  for (const choice of scene.choices) {
    allChoiceIds.add(choice.id)
    if (!choice.nextSceneId || SKIP_TARGETS.has(choice.nextSceneId)) continue
    if (!scenesById[choice.nextSceneId]) {
      brokenLinks.push(`${scene.id} → ${choice.nextSceneId} (${choice.id})`)
    }
    if (choice.startCombat) {
      const exists = COMBAT_ENCOUNTERS.some((e) => e.id === choice.startCombat)
      if (!exists) brokenLinks.push(`бой ${choice.startCombat} в ${choice.id}`)
    }
    if (choice.meetCharacters) {
      for (const cid of choice.meetCharacters) {
        if (!MAIN_CHARACTERS.some((c) => c.id === cid)) {
          brokenLinks.push(`персонаж ${cid} в ${choice.id}`)
        }
      }
    }
    if (choice.changeRelationship) {
      const cid = choice.changeRelationship.characterId
      if (!MAIN_CHARACTERS.some((c) => c.id === cid)) {
        brokenLinks.push(`отношения ${cid} в ${choice.id}`)
      }
    }
  }
}

assert(brokenLinks.length === 0, 'Все nextSceneId валидны', brokenLinks.slice(0, 5).join('; '))

for (const ending of STORY_ENDINGS) {
  const sceneId = `ch10-final-${ending.id}`
  assert(scenesById[sceneId] !== undefined, `Сцена финала ${ending.id}`, 'отсутствует')
}

// ─── 3. Флаги сюжета ──────────────────────────────────────────────────
section('Флаги сюжета')
const orphanFlags: string[] = []
for (const choiceId of Object.keys(CHOICE_STORY_FLAGS)) {
  if (!allChoiceIds.has(choiceId)) orphanFlags.push(choiceId)
}
assert(orphanFlags.length === 0, 'CHOICE_STORY_FLAGS ссылаются на реальные выборы', orphanFlags.join(', '))

for (const sceneId of Object.keys(SCENE_STORY_FLAGS)) {
  assert(scenesById[sceneId] !== undefined, `SCENE_STORY_FLAGS: ${sceneId}`, 'сцена не найдена')
}

// ─── 4. Достижимость глав 1→10 ───────────────────────────────────────
section('Достижимость сюжета')
const reachable = new Set<string>()
const queue = [START_SCENE_ID]
while (queue.length) {
  const id = queue.shift()!
  if (reachable.has(id)) continue
  reachable.add(id)
  const scene = scenesById[id]
  if (!scene) continue
  for (const c of scene.choices) {
    if (c.nextSceneId && !SKIP_TARGETS.has(c.nextSceneId) && scenesById[c.nextSceneId]) {
      queue.push(c.nextSceneId)
    }
  }
}

const ch10Scenes = allScenes.filter((s) => s.id.startsWith('ch10-')).map((s) => s.id)
const unreachableCh10 = ch10Scenes.filter((id) => !reachable.has(id) && !id.startsWith('ch10-final-'))
assert(
  reachable.has('ch10-future-start'),
  'Глава 10 достижима из старта',
  `посещено ${reachable.size} сцен`,
)
assert(
  unreachableCh10.length <= 1,
  'Почти все сцены гл.10 достижимы',
  unreachableCh10.join(', '),
)

// ─── 5. Резолвер концовок ─────────────────────────────────────────────
section('Резолвер 19 концовок')
const endingScenarios: Record<string, Partial<GameState>> = {
  'batat-king': {
    storyFlags: ['batat-monopoly', 'final-work-accept'],
    visitedScenes: ['ch5-ending-monopoly'],
    stats: { ...INITIAL_STATS, money: 120 },
  },
  'great-garbage-collector': {
    storyFlags: ['union-member', 'saved-garbage-men', 'final-work-reform'],
    visitedScenes: ['ch1-ending-union', 'ch9-ending-restore'],
    relationships: {
      ...createInitialRelationships(),
      'veteran-mark': { level: 55, met: true, betrayed: false, helpedCount: 2 },
    },
  },
  'complex-savior': {
    storyFlags: ['final-work-reform', 'forgave-scientist'],
    visitedScenes: ['ch6-ending-forgive'],
  },
  'batat-dictator': {
    storyFlags: ['batat-monopoly', 'burned-bar'],
    visitedScenes: ['ch5-ending-monopoly', 'ch4-ending-burn'],
    stats: { ...INITIAL_STATS, reputation: 70 },
  },
  'best-friend': {
    storyFlags: ['farewell-all-heroes', 'final-freedom-balance'],
    visitedScenes: ['ch10-side-farewell'],
    companions: ['young-dima', 'veteran-mark', 'sheep-zyuzya'],
    relationships: {
      ...createInitialRelationships(),
      'young-dima': { level: 50, met: true, betrayed: false, helpedCount: 3 },
      'veteran-mark': { level: 50, met: true, betrayed: false, helpedCount: 3 },
      'lenya-hero': { level: 45, met: true, betrayed: false, helpedCount: 2 },
      'sheep-zyuzya': { level: 40, met: true, betrayed: false, helpedCount: 2 },
    },
  },
  'carrot-victory': {
    storyFlags: ['carrot-war-win', 'final-freedom-balance'],
    visitedScenes: ['ch7-ending-carrot'],
  },
  'robot-world': {
    storyFlags: ['robot-alliance', 'final-work-accept'],
    visitedScenes: ['ch9-ending-robots'],
  },
  'mk-victory': {
    storyFlags: ['mk-informant', 'sold-bar-mk', 'exposed-mk-elon'],
    visitedScenes: ['ch1-ending-mk', 'ch4-ending-sold', 'ch8-ending-fake'],
  },
  'galaxy-farmer': {
    storyFlags: ['rocket-launched', 'batat-monopoly'],
    visitedScenes: ['ch8-ending-launch', 'ch5-ending-monopoly'],
  },
  'powerless-pinguinoid': {
    storyFlags: ['exposed-scientist', 'betrayed-scientist'],
    visitedScenes: ['ch6-ending-expose', 'ch2-ending-betray'],
    stats: { ...INITIAL_STATS, mood: 30 },
  },
  'hive-mind': {
    storyFlags: ['final-merge-yes', 'merged-scientist'],
    visitedScenes: ['ch6-ending-merge', 'ch8-ending-complex'],
  },
  'bar-legend': {
    storyFlags: ['bar-founder', 'final-freedom-balance'],
    visitedScenes: ['ch4-ending-legend'],
    stats: { ...INITIAL_STATS, mood: 60 },
  },
  'last-garbage-collector': {
    storyFlags: ['garbage-compromise', 'freelancer'],
    visitedScenes: ['ch9-ending-compromise', 'ch1-ending-freelance'],
  },
  'cartoon-dimension': {
    storyFlags: ['zyuzya-friend', 'bar-concert'],
    visitedScenes: ['ch4-ending-legend'],
    relationships: {
      ...createInitialRelationships(),
      'lenya-hero': { level: 50, met: true, betrayed: false, helpedCount: 1 },
      'sheep-zyuzya': { level: 45, met: true, betrayed: false, helpedCount: 1 },
    },
  },
  'lab-destroyer': {
    storyFlags: ['lab-destroyer', 'final-freedom-destroy'],
    visitedScenes: ['ch3-ending-destroy'],
  },
  'batat-bankrupt': {
    storyFlags: ['batat-bankrupt'],
    visitedScenes: ['ch5-ending-bankrupt'],
  },
  'work-utopia': {
    storyFlags: ['final-work-accept'],
  },
  'balanced-future': {
    storyFlags: ['final-freedom-balance', 'crop-treaty'],
    visitedScenes: ['ch7-ending-treaty'],
  },
  'freedom-chaos': {
    storyFlags: ['final-freedom-destroy'],
  },
}

for (const ending of STORY_ENDINGS) {
  const scenario = endingScenarios[ending.id]
  if (!scenario) {
    fail(`Сценарий для ${ending.id}`, 'не задан')
    continue
  }
  const result = resolveEnding(baseState(scenario))
  assert(
    result.id === ending.id,
    `Концовка «${ending.title}»`,
    `ожидали ${ending.id}, получили ${result.id}`,
  )
}

// ─── 6. Боевая система ────────────────────────────────────────────────
section('Боевая система')
for (const enc of COMBAT_ENCOUNTERS) {
  const combat = startCombat(enc.id)
  assert(combat !== null, `Старт боя ${enc.id}`, 'null')
}
const combatState = baseState({
  activeCombat: startCombat('garbage-bot')!,
})
const afterAction = applyUnconventionalAction(combatState, 'distract')
assert(afterAction.activeCombat !== null, 'Действие distract в бою', 'бой пропал')

// ─── 7. Бататная ферма ────────────────────────────────────────────────
section('Бататная ферма')
let farm = createInitialFarmState()
farm = plantAll(farm)
farm = waterAll(farm)
farm = harvestAll(farm)
farm = advanceFarmDay(farm)
assert(farm.day === 2, 'Ферма: день продвинулся', `day=${farm.day}`)
assert(farm.money >= 0, 'Ферма: деньги не отрицательные', `${farm.money}`)

// ─── 8. Бизнес-симулятор ──────────────────────────────────────────────
section('Бизнес-симулятор')
let biz = createInitialBusinessState()
biz = openOrUpgradeBusiness(biz, 'farm')
biz = hireBusinessWorker(biz)
biz = assignWorker(biz, 'farm')
biz = advanceBusinessDay(biz)
assert(biz.day === 2, 'Бизнес: день продвинулся', `day=${biz.day}`)
assert(biz.businesses.farm.level >= 1, 'Бизнес: ферма открыта', `level=${biz.businesses.farm.level}`)

// ─── 9. Генератор NPC ─────────────────────────────────────────────────
section('Генератор NPC')
const npc1 = generateRandomNpc({ locationId: 'garbage-alley', gameDay: 1, excludeTemplateIds: [] })
const npc2 = generateRandomNpc({
  locationId: 'garbage-alley',
  gameDay: 1,
  excludeTemplateIds: [npc1.templateId],
})
assert(npc1.templateId !== npc2.templateId || npc1.name !== npc2.name, 'NPC: уникальность', 'дубликат')
assert(npc1.name.length > 0, 'NPC: имя не пустое', npc1.name)

// ─── 10. Сцены персонажей ─────────────────────────────────────────────
section('Сцены персонажей')
assert(
  !!scenesById[RETURN_TO_CITY_SCENE_ID],
  'Сцена return-to-city',
  'отсутствует',
)
for (const scene of CHARACTER_SCENES) {
  if (scene.id === RETURN_TO_CITY_SCENE_ID) continue
  for (const choice of scene.choices) {
    if (choice.nextSceneId === 'mystery-first-sign') continue
    assert(
      choice.returnToExplore === true,
      `returnToExplore: ${scene.id}/${choice.id}`,
      'должен возвращать в город',
    )
  }
}

// ─── 11. Симуляция прохождения ────────────────────────────────────────
section('Симуляция полного прохождения')
const paths = [
  {
    name: 'Союз → монополия → батат',
    choices: [
      'ch1-go-union', 'ch1-join', 'ch1-end-union', 'ch1-to-ch2',
      'ch2-volunteer', 'ch2-cooperate', 'ch2-to-ch3',
      'ch3-explore', 'ch3-destroy', 'ch3-to-ch4',
      'ch4-open', 'ch4-legend', 'ch4-to-ch5',
      'ch5-farm', 'ch5-monopoly', 'ch5-to-ch6',
      'ch6-trust', 'ch6-forgive', 'ch6-to-ch7',
      'ch7-fight', 'ch7-batat-win', 'ch7-to-ch8',
      'ch8-launch', 'ch8-launch-go', 'ch8-launch-ch9',
      'ch9-strike', 'ch9-strike-win', 'ch9-to-ch10',
      'ch10-door-work', 'ch10-work-accept',
    ],
  },
  {
    name: 'МК → морковка',
    choices: [
      'ch1-run', 'ch1-loner-mk', 'ch1-mk-ch2',
      'ch2-escape', 'ch2-caught', 'ch2-esc-ch3',
      'ch3-server', 'ch3-server-cages', 'ch3-join', 'ch3-join-ch4',
      'ch4-sell-mk', 'ch4-sold-ch5',
      'ch5-farm', 'ch5-bankrupt', 'ch5-bank-ch6',
      'ch6-expose', 'ch6-exp-ch7',
      'ch7-fight', 'ch7-carrot-win', 'ch7-car-ch8',
      'ch8-investigate', 'ch8-fake', 'ch8-fake-ch9',
      'ch9-negotiate', 'ch9-accept', 'ch9-com-ch10',
      'ch10-door-freedom', 'ch10-freedom-balance',
    ],
  },
]

for (const path of paths) {
  let sceneId = START_SCENE_ID
  let valid = true
  for (const choiceId of path.choices) {
    const scene = scenesById[sceneId]
    if (!scene) { valid = false; break }
    const choice = scene.choices.find((c) => c.id === choiceId)
    if (!choice) { valid = false; break }
    sceneId = choice.nextSceneId === ENDING_RESOLVER_SCENE_ID
      ? `ch10-final-${resolveEnding(baseState({ storyFlags: [], visitedScenes: [] })).id}`
      : choice.nextSceneId
    if (!scenesById[sceneId] && !SKIP_TARGETS.has(sceneId)) { valid = false; break }
  }
  assert(valid, `Путь «${path.name}»`, `оборвался на ${sceneId}`)
}

// ─── Итог ─────────────────────────────────────────────────────────────
console.log(`\n${'═'.repeat(50)}`)
console.log(`Пройдено: ${passed}  |  Провалено: ${failed}`)
if (failed > 0) {
  console.log('СТАТУС: ЕСТЬ ОШИБКИ')
  process.exit(1)
}
console.log('СТАТУС: ВСЁ ОК')
process.exit(0)