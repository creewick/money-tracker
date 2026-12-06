import { categoryMonthRows } from '../../domain/monthly/categoryMonthRows';
import type { CategoryMonthRow } from '../../domain/monthly/CategoryMonthRow';
import { flowKindOf } from '../../domain/monthly/flowKindOf';
import { lastMonthWithData } from '../../domain/monthly/lastMonthWithData';
import type { MonthData } from '../../domain/monthly/MonthData';
import type { MonthKind } from '../../domain/monthly/MonthKind';
import { MONTH_LOOKS } from './MONTH_LOOKS';

export type MonthTable = {
  rows: CategoryMonthRow[];
  month: string;
  look: { focus: number; color: string };
};

export function monthTableOf(months: readonly MonthData[], kind: MonthKind): MonthTable {
  const focus = lastMonthWithData(months);
  const flow = flowKindOf(kind);
  const color = MONTH_LOOKS[flow].color;
  return {
    rows: categoryMonthRows(months, flow),
    month: months[focus]?.month ?? '',
    look: { focus, color },
  };
}
