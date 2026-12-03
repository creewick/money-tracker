import { niceTicks } from '../domain/periods/niceTicks';
import type { ElementSize } from '../ui/observeSize';
import { BAR_CHART } from './BAR_CHART';
import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';

type Size = ElementSize;

export function layoutBarChart(data: BarChartData, size: Size): BarChartGeometry {
  const plotWidth = size.width - BAR_CHART.axisWidth;
  const baseline = size.height - BAR_CHART.bottom;
  const ticks = niceTicks(Math.max(...data.values, 0));
  const slot = plotWidth / Math.max(data.values.length, 1);
  const y = valueScale(baseline, ticks.at(-1) ?? 1);
  return { ...size, plotWidth, baseline, slot, barWidth: barWidth(slot, data.wideBars), ticks, y };
}

function valueScale(baseline: number, top: number): (value: number) => number {
  return (value) => BAR_CHART.top + (baseline - BAR_CHART.top) * (1 - value / top);
}

function barWidth(slot: number, wide: boolean): number {
  const max = wide ? BAR_CHART.maxWideBar : BAR_CHART.maxBar;
  return Math.max(BAR_CHART.minBar, Math.min(max, slot * BAR_CHART.barShare));
}
