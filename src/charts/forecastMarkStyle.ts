import type { CSSProperties } from 'react';
import type { GaugeRun } from './GaugeRun';
import { gaugeHue } from './gaugeHue';
import { revealDelayStyle } from './revealDelayStyle';

export function forecastMarkStyle(run: GaugeRun, angle: number): CSSProperties {
  const fill = `oklch(var(--mk-l) var(--mk-c) ${String(gaugeHue(angle))})`;
  return { fill, ...revealDelayStyle(run, angle) };
}
