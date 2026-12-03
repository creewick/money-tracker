import { DONUT_SHAPE } from './DONUT_SHAPE';
import type { DonutPart } from './DonutPart';

const PERCENT = 100;

export function groupDonutParts(parts: readonly DonutPart[]): DonutPart[] {
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1;
  const big = (part: DonutPart, index: number): boolean =>
    index < DONUT_SHAPE.maxParts && (part.value / total) * PERCENT >= DONUT_SHAPE.minShare;
  const kept = parts.filter(big);
  const rest = parts
    .filter((part, index) => !big(part, index))
    .reduce((sum, part) => sum + part.value, 0);
  return rest > 0 ? [...kept, { value: rest, color: DONUT_SHAPE.restColor }] : kept;
}
