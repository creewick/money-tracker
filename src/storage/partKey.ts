import type { ChunkSlot } from './ChunkHeader';

export function partKey(key: string, index: number, slot: ChunkSlot = ''): string {
  return `${key}_${slot}${String(index)}`;
}
