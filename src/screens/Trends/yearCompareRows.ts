import { formatAmount } from '../../domain/format/formatAmount';
import { previousYear } from '../Year/previousYear';
import { TENGE_UNIT } from './TREND_TEXTS';
import type { TrendRowData } from './TrendRowData';

type Compare = { now: number; before: number; year: string };

export function yearCompareRows({ now, before, year }: Compare): TrendRowData[] {
  const top = Math.max(now, before, 1);
  const row = (key: string, amount: number, label: string): TrendRowData => {
    const value = formatAmount(amount);
    return { key, value, unit: TENGE_UNIT, label, share: amount / top, current: key === 'now' };
  };
  return [row('now', now, year), row('before', before, previousYear(year))];
}
