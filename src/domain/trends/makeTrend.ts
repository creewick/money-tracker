import { relativeChange } from './relativeChange';
import type { Trend } from './Trend';
import type { TrendFigures } from './TrendFigures';
import type { TrendHead } from './TrendHead';

export function makeTrend(head: TrendHead, figures: TrendFigures, steady = false): Trend {
  const change = relativeChange(figures.current, figures.usual);
  const impact = steady ? 0 : figures.impact;
  return { ...head, ...figures, change, steady, impact };
}
