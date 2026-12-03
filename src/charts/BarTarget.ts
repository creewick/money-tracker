import type { RefObject } from 'react';
import type { BarChartData } from './BarChartData';
import type { BarChartGeometry } from './BarChartGeometry';

export type BarTarget = {
  ref: RefObject<HTMLDivElement | null>;
  geo: BarChartGeometry | null;
  data: BarChartData;
  onPick: (index: number | null) => void;
};
