import type { DateSpan } from '../analytics/DateSpan';
import { datesBetween } from '../dates/datesBetween';
import { expectedPayments } from './expectedPayments';
import type { ForecastModel } from './ForecastModel';
import { spreadEveryday } from './spreadEveryday';
import { sumBy } from './sumBy';

type Totals = Map<string, number>;

export function expectedByCategory(model: ForecastModel, span: DateSpan, after: string): Totals {
  const due = expectedPayments(model, span, after);
  const totals = sumBy(due, (p) => [p.categoryId, Math.abs(p.amount)]);
  spreadEveryday(totals, model, datesBetween(span.from, span.to));
  return totals;
}
