import type { Period } from './Period';

export function samePeriod(a: Period, b: Period): boolean {
  return a.kind === b.kind && a.id === b.id;
}
