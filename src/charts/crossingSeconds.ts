import { GAUGE_MOTION, GAUGE_MOTION_END } from './GAUGE_MOTION';
import type { GaugeRun } from './GaugeRun';
import { gaugeAngleAt } from './gaugeAngleAt';
import { passedAngle } from './passedAngle';

export function crossingSeconds(run: GaugeRun, mark: number): number | null {
  const step = 1 / GAUGE_MOTION.sampleRate;
  const frames = Math.ceil(GAUGE_MOTION_END / step);
  const starts = Array.from({ length: frames }, (_, frame) => frame * step);
  const hit = starts.find((at) =>
    passedAngle(gaugeAngleAt(at, run), gaugeAngleAt(at + step, run), mark),
  );
  return hit ?? null;
}
