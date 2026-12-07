import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import type { Situation } from '../Situation';

const RULES = { visits: 6, newShare: 0.05, smallLimit: 2000, smallCount: 20, smallShare: 0.1 };

function merchantOften({ monthSpends }: Facts): Match | null {
  const purchases = monthSpends.filter((s) => s.isPurchase);
  const top = groupSpends(purchases, (s) => s.merchant).sort((a, b) => b.count - a.count)[0];
  if (top === undefined || top.count < RULES.visits) return null;
  const values = { продавец: top.name, число: String(top.count) };
  return {
    values: { ...values, сумма: formatAmount(top.sum), чек: formatAmount(top.sum / top.count) },
  };
}

function merchantNew({ spends, monthSpends, spent, usualMonths, month }: Facts): Match | null {
  if (usualMonths.length === 0) return null;
  const known = new Set(spends.filter((s) => s.date < `${month}-01`).map((s) => s.merchant));
  const fresh = monthSpends.filter((s) => s.isPurchase && !known.has(s.merchant));
  const found = fresh.find((s) => s.amount >= spent * RULES.newShare);
  if (found === undefined) return null;
  const values = { продавец: found.merchant, сумма: formatAmount(found.amount) };
  return { values: { ...values, дата: formatDayMonth(found.date) } };
}

function smallSpends({ monthSpends, spent }: Facts): Match | null {
  const small = monthSpends.filter((s) => s.isPurchase && s.amount <= RULES.smallLimit);
  const sum = small.reduce((all, s) => all + s.amount, 0);
  if (small.length < RULES.smallCount || sum < spent * RULES.smallShare) return null;
  return { values: { число: String(small.length), сумма: formatAmount(sum) } };
}

export const merchantSituations: readonly Situation[] = [
  { id: 'merchant-often', weight: 34, find: merchantOften },
  { id: 'merchant-new', weight: 36, find: merchantNew },
  { id: 'small-spends', weight: 32, find: smallSpends },
];
