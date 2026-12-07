import { addDays } from '../../dates/addDays';
import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import { between } from '../between';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';

const RULES = { topShare: 30, bigShare: 15, recentDays: 3 };

function categoryTop({ monthSpends, spent }: Facts): Match | null {
  const [first, second] = groupSpends(monthSpends, (s) => s.category);
  if (first === undefined) return null;
  const percent = percentOf(first.sum, spent);
  if (percent < RULES.topShare) return null;
  const values = { категория: first.name, сумма: formatAmount(first.sum) };
  const next: Record<string, string> = second === undefined ? {} : { вторая: second.name };
  return { values: { ...values, ...next, процент: String(percent) } };
}

function bigPurchase({ monthSpends, spent, last }: Facts): Match | null {
  const recent = between(monthSpends, addDays(last, 1 - RULES.recentDays), last);
  const found = recent.filter((s) => s.isPurchase).sort((a, b) => b.amount - a.amount)[0];
  if (found === undefined) return null;
  const percent = percentOf(found.amount, spent);
  if (percent < RULES.bigShare) return null;
  const values = { продавец: found.merchant, дата: formatDayMonth(found.date) };
  return { values: { ...values, сумма: formatAmount(found.amount), процент: String(percent) } };
}

export const purchaseSituations: readonly Situation[] = [
  { id: 'category-top', weight: 35, find: categoryTop },
  { id: 'big-purchase', weight: 62, needsFresh: true, find: bigPurchase },
];
