import type { BalancePoint } from '../domain/balance/BalancePoint';
import type { BalanceChartGeometry } from './BalanceChartGeometry';
import type { LinesBox } from './LinesBox';

export function measureLinesBox(
  points: readonly BalancePoint[],
  geo: BalanceChartGeometry,
): LinesBox {
  const [first, last] = [points.at(0), points.at(-1)];
  if (first === undefined || last === undefined) return { left: 0, width: geo.width };
  const left = geo.x(first.date);
  const width = geo.x(last.date) - left;
  return width > 0 ? { left, width } : { left: 0, width: geo.width };
}
