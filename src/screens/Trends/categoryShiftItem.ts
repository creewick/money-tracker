import type { CategoryChange } from '../../domain/overview/CategoryChange';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { findTrendLook } from './findTrendLook';
import type { TrendsCardContext } from './TrendsCardContext';
import type { YearShiftItem } from './YearShiftItem';

type Source = { rows: readonly CategoryAmount[]; ctx: TrendsCardContext };

export function categoryShiftItem(shift: CategoryChange, { rows, ctx }: Source): YearShiftItem {
  const id = shift.categoryId;
  const look = findTrendLook(id, ctx);
  const now = rows.find((row) => row.categoryId === id)?.amount ?? 0;
  const chip = { kind: 'category', id, label: look.name } as const;
  return { id, name: look.name, now, before: now - shift.delta, look, chip };
}
