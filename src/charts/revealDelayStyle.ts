import type { CSSProperties } from 'react';
import type { GaugeRun } from './GaugeRun';
import { forecastRevealDelay } from './forecastRevealDelay';

export function revealDelayStyle(run: GaugeRun, angle: number): CSSProperties {
  return { '--reveal-delay': `${String(forecastRevealDelay(run, angle))}s` };
}
