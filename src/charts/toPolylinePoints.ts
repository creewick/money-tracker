import type { Point } from './Point';

export function toPolylinePoints(points: readonly Point[]): string {
  return points.map((p) => `${String(p.x)},${String(p.y)}`).join(' ');
}
