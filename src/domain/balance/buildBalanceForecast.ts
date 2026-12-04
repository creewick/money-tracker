import { addMonths } from '../dates/addMonths';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { monthOf } from '../dates/monthOf';
import { buildForecastModel } from '../forecast/buildForecastModel';
import { withoutHiddenRecurring } from '../forecast/withoutHiddenRecurring';
import { lastStatementDate } from '../summary/lastStatementDate';
import type { BalanceForecast } from './BalanceForecast';
import type { BalanceForecastSource } from './BalanceForecastSource';
import { budgetOperations } from './budgetOperations';
import { buildBalanceTimeline } from './buildBalanceTimeline';
import { FORECAST_MONTHS_AHEAD } from './FORECAST_MONTHS_AHEAD';

export function buildBalanceForecast(source: BalanceForecastSource): BalanceForecast | null {
  const { ledger, categories, plans, today } = source;
  const operations = budgetOperations(source);
  const found = buildForecastModel(operations, lastStatementDate(ledger) ?? today, plans);
  const model = withoutHiddenRecurring(found, source.hidden ?? []);
  const end = lastDayOfMonth(addMonths(monthOf(today), FORECAST_MONTHS_AHEAD));
  const timeline = buildBalanceTimeline({ ledger, model, end });
  const kinds = new Map(categories.map((category) => [category.id, category.kind]));
  return timeline === null ? null : { timeline, model, operations, kinds };
}
