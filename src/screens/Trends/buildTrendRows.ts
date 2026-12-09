import type { Trend } from '../../domain/trends/Trend';
import { formatTrendValue } from './formatTrendValue';
import { periodLabel } from './periodLabel';
import type { TrendRowData } from './TrendRowData';
import { trendUnit } from './trendUnit';
import { usualLabel } from './usualLabel';

type RowSource = { trend: Trend; amount: number; top: number };

export function buildTrendRows(trend: Trend): TrendRowData[] {
  const top = Math.max(trend.current, trend.usual);
  const now = rowOf({ trend, amount: trend.current, top }, 'now', periodLabel(trend));
  return [now, rowOf({ trend, amount: trend.usual, top }, 'usual', usualLabel(trend))];
}

function rowOf({ trend, amount, top }: RowSource, key: string, label: string): TrendRowData {
  const value = formatTrendValue(trend.kind, amount);
  const unit = trendUnit(trend.kind, amount);
  const share = top <= 0 ? 0 : Math.max(0, amount / top);
  return { key, value, unit, label, share, current: key === 'now' };
}
