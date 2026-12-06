import type { Point } from './Point';

export function pointText({ x, y }: Point): string {
  return `${x.toFixed(2)} ${y.toFixed(2)}`;
}
