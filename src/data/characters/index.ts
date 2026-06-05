import { MAIN_CHARACTERS } from './mainCharacters'
import type { GameCharacter } from '../../types/character'

const CHARACTER_MAP = new Map(MAIN_CHARACTERS.map((c) => [c.id, c]))

export function getCharacter(id: string): GameCharacter | undefined {
  return CHARACTER_MAP.get(id)
}

export function getAllCharacters(): GameCharacter[] {
  return MAIN_CHARACTERS
}

export function getFactionLabel(faction: GameCharacter['faction']): string {
  const labels: Record<GameCharacter['faction'], string> = {
    independent: 'Независимый',
    'garbage-collectors-union': 'Союз Мусорщиков',
    'world-corporation': 'Мировая Корпорация',
    complex: 'Комплекс',
    cartoon: 'Мультяшный мир',
    artificial: 'Искусственное существо',
  }
  return labels[faction] ?? faction
}
