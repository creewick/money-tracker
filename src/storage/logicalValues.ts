import { partKey } from './partKey';
import type { Snapshot } from './readSnapshot';

export function logicalValues(snapshot: Snapshot): Record<string, string> {
  const entries = Object.entries(snapshot).flatMap(([key, value]): [string, string][] => {
    const text = joinedParts(snapshot, key, Number(value));
    return text === null ? [] : [[key, text]];
  });
  return Object.fromEntries(entries);
}

function joinedParts(snapshot: Snapshot, key: string, count: number): string | null {
  if (!Number.isInteger(count) || count <= 0) return null;
  const parts = Array.from({ length: count }, (_, index) => snapshot[partKey(key, index)]);
  return parts.every((part) => part !== undefined) ? parts.join('') : null;
}
