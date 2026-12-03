import type { Snapshot } from '../storage/readSnapshot';

const CACHE_KEY = 'money-tracker-cache';

export const snapshotCache = {
  read(): Snapshot | null {
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(CACHE_KEY) ?? 'null');
      return isSnapshot(parsed) ? parsed : null;
    } catch {
      return null;
    }
  },
  write(snapshot: Snapshot): void {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
    } catch {
      window.localStorage.removeItem(CACHE_KEY);
    }
  },
};

function isSnapshot(value: unknown): value is Snapshot {
  if (typeof value !== 'object' || value === null) return false;
  return Object.values(value).every((item) => typeof item === 'string');
}
