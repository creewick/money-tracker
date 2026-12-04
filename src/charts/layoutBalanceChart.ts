import { daysBetween } from '../domain/dates/daysBetween';
import { rangeTicks } from '../domain/periods/rangeTicks';
import type { ElementSize } from '../ui/observeSize';
import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartData } from './BalanceChartData';
import type { BalanceChartGeometry } from './BalanceChartGeometry';

type Geometry = BalanceChartGeometry;

export function layoutBalanceChart(data: BalanceChartData, size: ElementSize): Geometry {
  const plotWidth = size.width - BALANCE_CHART.axisWidth;
  const baseline = size.height - BALANCE_CHART.bottom;
  const values = data.points.map((point) => point.value);
  const ticks = values.length === 0 ? [0, 1] : rangeTicks(Math.min(...values), Math.max(...values));
  const span = Math.max(1, daysBetween(data.period.from, data.period.to));
  const x = (date: string): number => (plotWidth * daysBetween(data.period.from, date)) / span;
  return { ...size, plotWidth, baseline, ticks, x, y: valueScale(ticks, baseline) };
}

function valueScale(ticks: readonly number[], baseline: number): (value: number) => number {
  const low = ticks[0] ?? 0;
  const high = ticks.at(-1) ?? 1;
  return (value) =>
    BALANCE_CHART.top + (baseline - BALANCE_CHART.top) * (1 - (value - low) / (high - low));
}
