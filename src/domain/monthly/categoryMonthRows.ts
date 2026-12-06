import type { FlowKind } from '../forecast/FlowKind';
import { categoryTotals } from './categoryTotals';
import { compareRows } from './compareRows';
import type { CategoryMonthRow } from './CategoryMonthRow';
import { earlierMonthIndexes } from './earlierMonthIndexes';
import { isShownRow } from './isShownRow';
import { lastMonthWithData } from './lastMonthWithData';
import type { MonthData } from './MonthData';
import { monthCategoryRow } from './monthCategoryRow';

export function categoryMonthRows(page: readonly MonthData[], kind: FlowKind): CategoryMonthRow[] {
  const focus = lastMonthWithData(page);
  if (focus < 0) return [];
  const totals = page.map((data) => categoryTotals(data, kind));
  const earlier = earlierMonthIndexes(page, focus);
  const ids = new Set(totals.flatMap((map) => [...map.keys()]));
  const rows = [...ids].map((id) => monthCategoryRow(id, { totals, focus, earlier }));
  return rows.filter(isShownRow).sort(compareRows);
}
