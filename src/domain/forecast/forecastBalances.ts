import { addDays } from '../dates/addDays';
import type { DatedValue } from '../dates/DatedValue';
import { datesBetween } from '../dates/datesBetween';
import { roundMoney } from '../money/roundMoney';
import type { BalanceForecastInput } from './BalanceForecastInput';
import { dailyChange } from './dailyChange';
import { expectedPayments } from './expectedPayments';
import { sumBy } from './sumBy';

export function forecastBalances({ model, start, to }: BalanceForecastInput): DatedValue[] {
  const span = { from: addDays(start.date, 1), to };
  const due = sumBy(expectedPayments(model, span, start.date), (p) => [p.date, p.amount]);
  let value = start.value;
  return datesBetween(span.from, to).map((date) => {
    value += (due.get(date) ?? 0) + dailyChange(model, date);
    return { date, value: roundMoney(value) };
  });
}
