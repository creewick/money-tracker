import { GAUGE_MOTION } from './GAUGE_MOTION';

export function gaugeCurve(seconds: number, overshoot: number): number {
  const { rise, settle, easePower } = GAUGE_MOTION;
  if (seconds < rise) return (1 + overshoot) * (1 - (1 - seconds / rise) ** easePower);
  const back = Math.min(1, (seconds - rise) / settle);
  return 1 + (overshoot * (1 + Math.cos(Math.PI * back))) / 2;
}
