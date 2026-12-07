import { daysBetween } from '../../dates/daysBetween';
import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import type { Facts } from '../Facts';
import type { Match } from '../Match';
import type { Situation } from '../Situation';

const RULES = { staleDays: 7 };

function noData({ spends, income }: Facts): Match | null {
  return spends.length === 0 && income === 0 ? { values: {} } : null;
}

function stale({ last, today, spends }: Facts): Match | null {
  const days = daysBetween(last, today);
  if (days <= RULES.staleDays || spends.length === 0) return null;
  return { values: { дата: formatDayMonth(last), дней: String(days) } };
}

function shortfall({ payday }: Facts): Match | null {
  const eve = payday?.eveBalance ?? null;
  if (payday === null || eve === null || eve >= 0) return null;
  const values = { дата: formatDayMonth(payday.date), дней: String(payday.days) };
  return { values: { ...values, сумма: formatAmount(-eve) } };
}

export const urgentSituations: readonly Situation[] = [
  { id: 'no-data', weight: 100, find: noData },
  { id: 'stale', weight: 95, find: stale },
  { id: 'shortfall', weight: 98, needsFresh: true, find: shortfall },
];
