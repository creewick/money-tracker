import { parseChunkHeader } from './parseChunkHeader';
import { partKeys } from './partKeys';
import type { Snapshot } from './readSnapshot';

export function logicalValues(snapshot: Snapshot): Record<string, string> {
  const entries = Object.entries(snapshot).flatMap(([key, value]): [string, string][] => {
    const text = joinedParts(snapshot, key, value);
    return text === null ? [] : [[key, text]];
  });
  return Object.fromEntries(entries);
}

function joinedParts(snapshot: Snapshot, key: string, value: string): string | null {
  const header = parseChunkHeader(value);
  if (header === null) return null;
  const parts = partKeys(key, header).map((part) => snapshot[part]);
  return parts.every((part) => part !== undefined) ? parts.join('') : null;
}
