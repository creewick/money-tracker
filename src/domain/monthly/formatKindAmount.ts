import { formatAmount } from '../format/formatAmount';
import { formatSignedAmount } from '../format/formatSignedAmount';
import type { MonthKind } from './MonthKind';

export function formatKindAmount(value: number, kind: MonthKind): string {
  return kind === 'net' ? formatSignedAmount(value) : formatAmount(value);
}
