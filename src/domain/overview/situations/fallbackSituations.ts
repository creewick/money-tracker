import { formatAmount } from '../../format/formatAmount';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import type { Values } from '../Values';

function fallback({ spends, monthSpends, spent, income, balance, seenDays }: Facts): Match | null {
  const latest = spends.at(-1);
  if (latest === undefined) return null;
  const values: Record<string, string> = { продавец: latest.merchant };
  values['сумма_траты'] = formatAmount(latest.amount);
  if (balance !== null) values['баланс'] = formatAmount(balance);
  const month: Values = monthValues({ spent, income, count: monthSpends.length, seenDays });
  return { values: { ...values, ...month } };
}

type Month = { spent: number; income: number; count: number; seenDays: number };

function monthValues({ spent, income, count, seenDays }: Month): Values {
  if (count === 0) return {};
  const values = { сумма: formatAmount(spent), доходы: formatAmount(income) };
  const daily = formatAmount(spent / Math.max(1, seenDays));
  return { ...values, число: String(count), в_день: daily };
}

export const fallbackSituations: readonly Situation[] = [
  { id: 'fallback', weight: 1, find: fallback },
];
