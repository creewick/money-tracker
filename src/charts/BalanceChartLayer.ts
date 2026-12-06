import type { BalanceChartData } from './BalanceChartData';
import type { BalanceChartGeometry } from './BalanceChartGeometry';

export type BalanceChartLayer = {
  data: BalanceChartData;
  geo: BalanceChartGeometry;
  reveal: boolean;
};
