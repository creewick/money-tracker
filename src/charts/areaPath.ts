import { linePath } from './linePath';
import type { Point } from './Point';

const DIGITS = 1;

export function areaPath(points: readonly Point[], bottom: number): string {
  const first = points[0]?.x ?? 0;
  const last = points.at(-1)?.x ?? 0;
  return `${linePath(points)}L${last.toFixed(DIGITS)},${String(bottom)}L${first.toFixed(DIGITS)},${String(bottom)}Z`;
}
