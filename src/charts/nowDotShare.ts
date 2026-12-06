import type { BalancePoint } from '../domain/balance/BalancePoint';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import { measureLinesBox } from './measureLinesBox';

type Points = readonly BalancePoint[];

export function nowDotShare(points: Points, geo: BalanceChartGeometry, date: string): number {
  const { left, width } = measureLinesBox(points, geo);
  return (geo.x(date) - left) / width;
}
