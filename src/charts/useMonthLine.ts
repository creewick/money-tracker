import type { MouseEvent, RefObject } from 'react';
import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';
import { interactionData } from './interactionData';
import { lineAsBars } from './lineAsBars';
import type { MonthLineChartData } from './MonthLineChartData';
import { useBarInteraction } from './useBarInteraction';
import { useMonthBarLayout } from './useMonthBarLayout';

type MonthLine = {
  ref: RefObject<HTMLDivElement | null>;
  geo: BarChartGeometry | null;
  base: BarChartData;
  onClick: (event: MouseEvent) => void;
};

export function useMonthLine(
  data: MonthLineChartData,
  onPick: (i: number | null) => void,
): MonthLine {
  const bars = lineAsBars(data);
  const { ref, geo } = useMonthBarLayout(bars);
  const base = interactionData(bars);
  return { ref, geo, base, onClick: useBarInteraction({ ref, geo, data: base, onPick }) };
}
