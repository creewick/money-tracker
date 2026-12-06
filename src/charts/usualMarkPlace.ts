import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugePoint } from './gaugePoint';

export function usualMarkPlace(angle: number): { cx: number; cy: number; r: number } {
  const { x, y } = gaugePoint(angle);
  return { cx: x, cy: y, r: GAUGE_SHAPE.usualMarkRadius };
}
