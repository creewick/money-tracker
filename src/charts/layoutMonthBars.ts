import { rangeTicks } from '../domain/periods/rangeTicks';
import type { ElementSize } from '../ui/observeSize';
import { BAR_CHART } from './BAR_CHART';
import type { BarChartGeometry } from './BarChartGeometry';
import { monthBarExtents } from './monthBarExtents';
import type { MonthBarChartData } from './MonthBarChartData';
import { monthBarWidth } from './monthBarWidth';
import { rangeScale } from './rangeScale';

export function layoutMonthBars(data: MonthBarChartData, size: ElementSize): BarChartGeometry {
  const plotWidth = size.width - BAR_CHART.axisWidth;
  const baseline = size.height - BAR_CHART.bottom;
  const extents = data.bars.flatMap(monthBarExtents);
  const ticks = rangeTicks(Math.min(0, ...extents), Math.max(1, ...extents));
  const slot = plotWidth / Math.max(data.bars.length, 1);
  const y = rangeScale(baseline, ticks);
  return { ...size, plotWidth, baseline, slot, barWidth: monthBarWidth(slot), ticks, y };
}
