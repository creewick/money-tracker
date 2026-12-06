import { GAUGE_MOTION_END } from './GAUGE_MOTION';
import { gaugeCurve } from './gaugeCurve';
import { gaugeOvershoot } from './gaugeOvershoot';

type Run = { from: number; to: number };

export function gaugeAngleAt(seconds: number, { from, to }: Run): number {
  if (seconds >= GAUGE_MOTION_END) return to;
  return from + (to - from) * gaugeCurve(seconds, gaugeOvershoot(from, to));
}
