import { formatAmount } from './formatAmount';
import { NBSP } from './NBSP';

export function formatMoney(value: number): string {
  return `${formatAmount(value)}${NBSP}₸`;
}
