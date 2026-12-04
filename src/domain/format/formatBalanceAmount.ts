import { formatAmount } from './formatAmount';
import { formatSignedAmount } from './formatSignedAmount';

export function formatBalanceAmount(value: number): string {
  return Math.round(value) < 0 ? formatSignedAmount(value) : formatAmount(value);
}
