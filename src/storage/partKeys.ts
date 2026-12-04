import type { ChunkHeader } from './ChunkHeader';
import { partKey } from './partKey';

export function partKeys(key: string, { count, slot }: ChunkHeader): string[] {
  return Array.from({ length: count }, (_, index) => partKey(key, index, slot));
}
