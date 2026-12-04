import type { RefObject } from 'react';
import type { BalanceChartData } from './BalanceChartData';
import type { BalanceChartGeometry } from './BalanceChartGeometry';

export type BalanceTarget = {
  ref: RefObject<HTMLDivElement | null>;
  geo: BalanceChartGeometry | null;
  data: BalanceChartData;
  onPick: (date: string | null) => void;
};
