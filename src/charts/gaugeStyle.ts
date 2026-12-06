import type { CSSProperties } from 'react';
import { GAUGE_CSS } from './GAUGE_CSS';
import type { GaugeRun } from './GaugeRun';
import { gaugeOvershoot } from './gaugeOvershoot';

export function gaugeStyle({ from, to }: GaugeRun): CSSProperties {
  const peak = from + (to - from) * (1 + gaugeOvershoot(from, to));
  return { ...GAUGE_CSS, '--angle-from': from, '--angle-peak': peak, '--angle-to': to };
}
