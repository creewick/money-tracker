import type { DateSpan } from '../analytics/DateSpan';
import type { CategoryKind } from '../categories/CategoryKind';
import type { ForecastModel } from './ForecastModel';
import type { ForecastOperation } from './ForecastOperation';

export type CategoryForecastInput = {
  operations: readonly ForecastOperation[];
  model: ForecastModel;
  span: DateSpan;
  last: string;
  kinds: ReadonlyMap<string, CategoryKind>;
};
