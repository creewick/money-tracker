import type { LineSeries } from './LineSeries';
import type { Point } from './Point';

export type BalanceLineShape = {
  fact: LineSeries;
  forecast: LineSeries;
  dot: (Point & { share: number }) | null;
};
