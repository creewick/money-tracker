import { GAUGE_MOTION } from './GAUGE_MOTION';
import { GAUGE_SHAPE } from './GAUGE_SHAPE';

export function gaugeOvershoot(from: number, to: number): number {
  if (to === from) return 0;
  const room = to > from ? GAUGE_SHAPE.sweep - to : to + GAUGE_SHAPE.sweep;
  const fits = (room - GAUGE_MOTION.endMargin) / Math.abs(to - from);
  return Math.max(0, Math.min(GAUGE_MOTION.overshoot, fits));
}
