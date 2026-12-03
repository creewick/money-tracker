import { CHART_BOX } from './CHART_BOX';
import type { Point } from './Point';
import { scaleToHeight } from './scaleToHeight';

export function sparklinePoints(values: readonly number[]): Point[] {
  const y = scaleToHeight(values);
  const step = CHART_BOX.width / Math.max(1, values.length - 1);
  return values.map((value, index) => ({ x: index * step, y: y(value) }));
}
