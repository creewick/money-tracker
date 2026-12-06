import { BAR_CHART } from './BAR_CHART';

export function rangeScale(baseline: number, ticks: readonly number[]): (value: number) => number {
  const low = ticks[0] ?? 0;
  const span = (ticks.at(-1) ?? 1) - low;
  return (value) => BAR_CHART.top + (baseline - BAR_CHART.top) * (1 - (value - low) / span);
}
