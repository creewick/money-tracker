import { GAUGE_SHAPE } from './GAUGE_SHAPE';

export function gaugeStartAngle(target: number): number {
  return target >= 0 ? -GAUGE_SHAPE.sweep : GAUGE_SHAPE.sweep;
}
