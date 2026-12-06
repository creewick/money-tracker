import type { GaugeRun } from './GaugeRun';

export function gaugeRunKey({ from, to }: GaugeRun): string {
  return `${String(from)}|${String(to)}`;
}
