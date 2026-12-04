import type { BalancePoint } from '../domain/balance/BalancePoint';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import { linePath } from './linePath';

type Points = readonly BalancePoint[];
type Paths = { fact: string | null; forecast: string | null };

export function balancePaths(points: Points, geo: BalanceChartGeometry): Paths {
  const fact = points.filter((point) => !point.forecast);
  const future = points.filter((point) => point.forecast);
  const bridge = future.length > 0 ? fact.slice(-1) : [];
  return { fact: pathOf(fact, geo), forecast: pathOf([...bridge, ...future], geo) };
}

function pathOf(points: Points, geo: BalanceChartGeometry): string | null {
  const placed = points.map((point) => ({ x: geo.x(point.date), y: geo.y(point.value) }));
  return placed.length > 1 ? linePath(placed) : null;
}
