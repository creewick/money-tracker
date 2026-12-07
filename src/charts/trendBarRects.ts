import { placeTrendBar } from './placeTrendBar';
import { TREND_BARS } from './TREND_BARS';
import type { TrendBarLayout } from './TrendBarLayout';

export function trendBarRects(
  values: readonly number[],
  usual: number,
  tallest: number = TREND_BARS.height,
): TrendBarLayout {
  const top = Math.max(1, usual, ...values) * TREND_BARS.headroom;
  const count = values.length;
  const bars = values.map((value, index) => placeTrendBar({ index, value, count, top, tallest }));
  return { bars, usualY: TREND_BARS.height - (usual / top) * tallest };
}
