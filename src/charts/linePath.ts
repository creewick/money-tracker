import type { Point } from './Point';

const DIGITS = 1;

export function linePath(points: readonly Point[]): string {
  return `M${points.map((p) => `${p.x.toFixed(DIGITS)},${p.y.toFixed(DIGITS)}`).join('L')}`;
}
