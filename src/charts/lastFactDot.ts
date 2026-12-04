import type { LinePoint } from './LinePoint';
import type { Point } from './Point';

type Dot = (Point & { share: number }) | null;

export function lastFactDot(fact: readonly (number | null)[], place: (p: LinePoint) => Point): Dot {
  const index = fact.findLastIndex((value) => value !== null);
  const value = fact[index];
  if (value === undefined || value === null || index >= fact.length - 1) return null;
  return { ...place({ index, value }), share: index / Math.max(1, fact.length - 1) };
}
