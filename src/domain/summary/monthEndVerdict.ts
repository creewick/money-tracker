import { formatMoney } from '../format/formatMoney';
import { NBSP } from '../format/NBSP';
import type { MonthTotals } from './MonthTotals';

export function monthEndVerdict({ income, expenses }: MonthTotals): string {
  const net = income - expenses;
  const tail = `к${NBSP}концу${NBSP}месяца`;
  return net >= 0
    ? `В${NBSP}плюсе на${NBSP}${formatMoney(net)} ${tail}`
    : `В${NBSP}минусе на${NBSP}${formatMoney(-net)} ${tail}`;
}
