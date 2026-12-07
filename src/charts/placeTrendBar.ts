import { TREND_BARS } from './TREND_BARS';
import type { TrendBarRect } from './TrendBarRect';
import type { TrendBarSlot } from './TrendBarSlot';

export function placeTrendBar({ index, value, count, top, tallest }: TrendBarSlot): TrendBarRect {
  const { width, height, gap, minHeight } = TREND_BARS;
  const barWidth = (width - gap * (count - 1)) / count;
  const barHeight = Math.max(minHeight, (value / top) * tallest);
  return { x: index * (barWidth + gap), y: height - barHeight, width: barWidth, height: barHeight };
}
