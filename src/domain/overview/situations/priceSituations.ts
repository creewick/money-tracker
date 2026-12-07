import { addDays } from '../../dates/addDays';
import { formatAmount } from '../../format/formatAmount';
import { median } from '../../forecast/median';
import type { RecurringPayment } from '../../forecast/RecurringPayment';
import { prettyMerchantName } from '../../merchants/prettyMerchantName';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { shortName } from '../shortName';
import type { Situation } from '../Situation';

const RULES = { change: 0.1, recentDays: 7 };

function change(payment: RecurringPayment, since: string, direction: number): Match | null {
  const sorted = [...payment.operations].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sorted.pop();
  if (latest === undefined || latest.date < since || sorted.length === 0) return null;
  const usual = median(sorted.map((o) => Math.abs(o.amount)));
  const paid = Math.abs(latest.amount);
  if (usual <= 0 || (paid - usual) * direction < usual * RULES.change) return null;
  return changeMatch(payment.name, paid, usual);
}

function changeMatch(name: string, paid: number, usual: number): Match {
  const values = { сумма: formatAmount(paid), обычно: formatAmount(usual) };
  const title = shortName(prettyMerchantName(name));
  return { values: { ...values, платёж: title, разница: formatAmount(Math.abs(paid - usual)) } };
}

function priceChange({ forecast, last }: Facts, direction: number): Match | null {
  const since = addDays(last, -RULES.recentDays);
  const expenses = (forecast?.model.recurring ?? []).filter((p) => p.kind === 'expense');
  const matches = expenses.map((payment) => change(payment, since, direction));
  return matches.find((match) => match !== null) ?? null;
}

export const priceSituations: readonly Situation[] = [
  { id: 'price-up', weight: 72, find: (f) => priceChange(f, 1) },
  { id: 'price-down', weight: 49, find: (f) => priceChange(f, -1) },
];
