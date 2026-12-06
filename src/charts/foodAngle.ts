import { GAUGE_SHAPE } from './GAUGE_SHAPE';

export function foodAngle(share: number): number {
  return (1 - 2 * share) * GAUGE_SHAPE.sweep;
}
