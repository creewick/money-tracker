import { addDays } from '../dates/addDays';
import { buildCategoryForecastList } from './buildCategoryForecastList';
import type { CategoryForecast } from './CategoryForecast';
import type { CategoryForecastInput } from './CategoryForecastInput';
import { expectedByCategory } from './expectedByCategory';
import { FLOW_KINDS } from './FLOW_KINDS';
import type { ForecastOperation } from './ForecastOperation';
import { sumBy } from './sumBy';

export function forecastCategories(input: CategoryForecastInput): CategoryForecast {
  const { operations, model, span, last, kinds } = input;
  const inSpan = operations.filter((o) => o.date >= span.from && o.date <= span.to);
  const fact = sumBy(inSpan, (o) => [o.categoryId, flowAmount(o)]);
  const from = addDays(last, 1) > span.from ? addDays(last, 1) : span.from;
  const rest = from > span.to ? new Map() : expectedByCategory(model, { ...span, from }, last);
  const lists = FLOW_KINDS.map((kind) => buildCategoryForecastList({ kind, fact, rest, kinds }));
  return { past: from > span.to, lists };
}

function flowAmount(operation: ForecastOperation): number {
  return operation.kind === 'expense' ? -operation.amount : operation.amount;
}
