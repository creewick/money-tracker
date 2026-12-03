import { formatAmount } from './formatAmount';

const MINUS = '−';

export function formatSignedAmount(value: number): string {
  if (Math.round(value) === 0) return formatAmount(0);
  return `${value > 0 ? '+' : MINUS}${formatAmount(Math.abs(value))}`;
}
