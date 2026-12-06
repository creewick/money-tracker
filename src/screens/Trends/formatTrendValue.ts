import { formatAmount } from '../../domain/format/formatAmount';
import type { TrendKind } from '../../domain/trends/Trend';

const CHECK_STEP = 10;

export function formatTrendValue(kind: TrendKind, value: number): string {
  if (kind === 'count') return String(Math.round(value));
  return formatAmount(kind === 'check' ? Math.round(value / CHECK_STEP) * CHECK_STEP : value);
}
