export const RANDOM_NPC_PREFIX = 'random:'

export function isRandomNpcId(npcId: string): boolean {
  return npcId.startsWith(RANDOM_NPC_PREFIX)
}

export function getRandomNpcInstanceId(npcId: string): string {
  return npcId.slice(RANDOM_NPC_PREFIX.length)
}
