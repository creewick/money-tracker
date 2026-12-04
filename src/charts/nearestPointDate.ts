import type { BalancePoint } from '../domain/balance/BalancePoint';
import { BALANCE_CHART } from './BALANCE_CHART';
import type { BalanceChartGeometry } from './BalanceChartGeometry';

type Points = readonly BalancePoint[];
type Geometry = BalanceChartGeometry;

export function nearestPointDate(points: Points, geo: Geometry, x: number): string | null {
  if (x > geo.plotWidth + BALANCE_CHART.pickSlack) return null;
  const distance = (point: BalancePoint): number => Math.abs(geo.x(point.date) - x);
  const sorted = [...points].sort((a, b) => distance(a) - distance(b));
  return sorted[0]?.date ?? null;
}
