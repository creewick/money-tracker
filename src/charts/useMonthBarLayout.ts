import type { RefObject } from 'react';
import { useElementSize } from '../ui/useElementSize';
import type { BarChartGeometry } from './BarChartGeometry';
import { layoutMonthBars } from './layoutMonthBars';
import type { MonthBarChartData } from './MonthBarChartData';

type Layout = { ref: RefObject<HTMLDivElement | null>; geo: BarChartGeometry | null };

export function useMonthBarLayout(data: MonthBarChartData): Layout {
  const { ref, size } = useElementSize();
  return { ref, geo: size.width > 0 && size.height > 0 ? layoutMonthBars(data, size) : null };
}
