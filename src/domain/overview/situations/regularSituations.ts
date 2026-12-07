import { addDays } from '../../dates/addDays';
import { monthOf } from '../../dates/monthOf';
import { formatAmount } from '../../format/formatAmount';
import type { RecurringPayment } from '../../forecast/RecurringPayment';
import { prettyMerchantName } from '../../merchants/prettyMerchantName';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { shortName } from '../shortName';
import type { Situation } from '../Situation';

const RULES = { youngDays: 100, minMonths: 2, maxMonths: 3 };

function isNew({ operations, kind }: RecurringPayment, since: string): boolean {
  const months = new Set(operations.map((o) => monthOf(o.date))).size;
  const young = operations.every((o) => o.date >= since);
  return kind === 'expense' && young && months >= RULES.minMonths && months <= RULES.maxMonths;
}

function newRecurring({ forecast, last }: Facts): Match | null {
  const since = addDays(last, -RULES.youngDays);
  const found = (forecast?.model.recurring ?? []).find((p) => isNew(p, since));
  const latest = found?.operations.at(-1);
  if (found === undefined || latest === undefined) return null;
  const name = shortName(prettyMerchantName(found.name));
  const months = new Set(found.operations.map((o) => monthOf(o.date))).size;
  const values = { платёж: name, продавец: name, число: String(months) };
  return { values: { ...values, сумма: formatAmount(Math.abs(latest.amount)) } };
}

export const regularSituations: readonly Situation[] = [
  { id: 'new-recurring', weight: 57, find: newRecurring },
];
