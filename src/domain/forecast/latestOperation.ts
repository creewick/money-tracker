import type { ForecastOperation } from './ForecastOperation';
import { smallestBy } from './smallestBy';

export function latestOperation(ops: readonly ForecastOperation[]): ForecastOperation | null {
  return smallestBy(ops, (o) => -Date.parse(o.date));
}
