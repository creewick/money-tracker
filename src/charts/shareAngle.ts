import { GAUGE_SHAPE } from './GAUGE_SHAPE';

export function shareAngle(share: number): number {
  return Math.max(-1, Math.min(1, share)) * GAUGE_SHAPE.sweep;
}
