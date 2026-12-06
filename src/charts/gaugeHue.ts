import { GAUGE_SHAPE } from './GAUGE_SHAPE';

const WHOLE_SWEEP = 2 * GAUGE_SHAPE.sweep;

export function gaugeHue(angle: number): number {
  return Math.round(
    GAUGE_SHAPE.hueFrom - (GAUGE_SHAPE.hueSpan * (angle + GAUGE_SHAPE.sweep)) / WHOLE_SWEEP,
  );
}
