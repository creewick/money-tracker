import { formatMoney } from '../format/formatMoney';
import { NBSP } from '../format/NBSP';
import type { MonthTotals } from './MonthTotals';

export function monthStandingSubtitle({ income, expenses }: MonthTotals): string {
  const net = Math.round(income - expenses);
  if (net === 0) return 'Ровно в ноль';
  return net > 0
    ? `В${NBSP}плюсе на${NBSP}${formatMoney(net)}`
    : `В${NBSP}минусе на${NBSP}${formatMoney(-net)}`;
}
