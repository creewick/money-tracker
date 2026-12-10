import { dateParts } from '../../dates/dateParts';
import { formatAmount } from '../../format/formatAmount';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import { deviationWords } from '../deviationWords';
import { percentOf } from '../percentOf';
import type { Situation } from '../Situation';
import { strengthOf } from '../strengthOf';
import { total } from '../total';
import { usualSpent } from '../usualSpent';

const RULES = { change: 30, share: 0.05 };

function changesOf(facts: Facts) {
  const names = new Set(facts.spends.map((s) => s.category));
  return [...names].map((name) => changeOf(facts, name));
}

function changeOf({ spends, usualMonths, seenDays, month }: Facts, name: string) {
  const own = spends.filter((s) => s.category === name);
  const usual = usualSpent(own, usualMonths, seenDays) ?? 0;
  const now = own.filter((s) => s.date.startsWith(month) && dateParts(s.date).day <= seenDays);
  const sum = total(now);
  return { name, sum, usual, percent: usual > 0 ? percentOf(sum - usual, usual) : 0 };
}

function categoryChange(facts: Facts, direction: number): Match | null {
  const least = facts.spent * RULES.share;
  const found = changesOf(facts)
    .filter((c) => c.percent * direction >= RULES.change && Math.max(c.sum, c.usual) >= least)
    .sort((a, b) => Math.abs(b.sum - b.usual) - Math.abs(a.sum - a.usual))[0];
  return found === undefined ? null : changeMatch(found);
}

function changeMatch({ name, sum, usual, percent }: ReturnType<typeof changeOf>): Match {
  const values = { категория: name, сумма: formatAmount(sum), обычно: formatAmount(usual) };
  const gap = { разница: formatAmount(Math.abs(sum - usual)), процент: String(Math.abs(percent)) };
  const growth = { отличие: deviationWords(percent) };
  return {
    values: { ...values, ...gap, ...growth },
    strength: strengthOf(Math.abs(percent), RULES.change),
  };
}

export const categorySituations: readonly Situation[] = [
  { id: 'category-up', weight: 66, find: (f) => categoryChange(f, 1) },
  { id: 'category-down', weight: 48, needsFresh: true, find: (f) => categoryChange(f, -1) },
];
