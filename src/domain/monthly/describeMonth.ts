import type { MonthData } from './MonthData';
import type { MonthKind } from './MonthKind';
import { monthBarOf } from './monthBarOf';
import { monthBarTotal } from './monthBarTotal';
import type { MonthTip } from './MonthTip';
import { tipLabel } from './tipLabel';
import { tipSplit } from './tipSplit';

const MIN_FORECAST = 1;

export function describeMonth(data: MonthData, kind: MonthKind): MonthTip {
  const bar = monthBarOf(data, kind);
  const approximate = Math.abs(bar.rest) >= MIN_FORECAST;
  const split = kind === 'net' ? tipSplit(data) : null;
  const label = tipLabel(data.month, approximate);
  return { label, total: monthBarTotal(bar), approximate, split };
}
