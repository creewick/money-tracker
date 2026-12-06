import { GAUGE_MOTION, GAUGE_MOTION_END } from './GAUGE_MOTION';
import type { GaugeRun } from './GaugeRun';
import { crossingSeconds } from './crossingSeconds';

export function forecastRevealDelay(run: GaugeRun, forecastAngle: number): number {
  const reached =
    run.from === run.to ? 0 : (crossingSeconds(run, forecastAngle) ?? GAUGE_MOTION_END);
  return reached + GAUGE_MOTION.forecastPause;
}
