import { DONUT_SHAPE } from './DONUT_SHAPE';
import type { DonutPart } from './DonutPart';
import type { DonutSegment } from './DonutSegment';
import { groupDonutParts } from './groupDonutParts';

const PERCENT = 100;
const MIN_LENGTH = 0.05;

type Layout = { shares: readonly number[]; inset: number };

export function donutSegments(parts: readonly DonutPart[]): DonutSegment[] {
  const grouped = groupDonutParts(parts);
  const total = grouped.reduce((sum, part) => sum + part.value, 0) || 1;
  const shares = grouped.map((part) => (part.value / total) * PERCENT);
  const layout = { shares, inset: grouped.length > 1 ? DONUT_SHAPE.gap / 2 : 0 };
  return grouped
    .map((part, key) => toSegment(part, key, layout))
    .filter((s) => s.length > MIN_LENGTH);
}

function toSegment(part: DonutPart, key: number, { shares, inset }: Layout): DonutSegment {
  const start = shares.slice(0, key).reduce((sum, share) => sum + share, 0) + inset;
  return { key, color: part.color, start, length: (shares[key] ?? 0) - inset * 2 };
}
