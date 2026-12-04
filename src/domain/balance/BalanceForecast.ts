import type { CategoryKind } from '../categories/CategoryKind';
import type { ForecastModel } from '../forecast/ForecastModel';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import type { BalanceTimeline } from './BalanceTimeline';

export type BalanceForecast = {
  timeline: BalanceTimeline;
  model: ForecastModel;
  operations: readonly ForecastOperation[];
  kinds: ReadonlyMap<string, CategoryKind>;
};
