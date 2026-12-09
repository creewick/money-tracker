import { formatAmount } from '../../domain/format/formatAmount';
import { TENGE_UNIT } from './TREND_TEXTS';
import type { TrendRowData } from './TrendRowData';

type RowSpec = { key: string; amount: number; label: string; share: number; current: boolean };

export function bigPurchaseRow({ amount, ...rest }: RowSpec): TrendRowData {
  return { ...rest, value: formatAmount(amount), unit: TENGE_UNIT };
}
