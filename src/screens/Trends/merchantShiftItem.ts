import type { CategoryChange } from '../../domain/overview/CategoryChange';
import type { MerchantTotal } from '../../domain/year/MerchantTotal';
import { findTrendLook } from './findTrendLook';
import type { TrendsCardContext } from './TrendsCardContext';
import type { YearShiftItem } from './YearShiftItem';

type Source = { rows: readonly MerchantTotal[]; ctx: TrendsCardContext };

export function merchantShiftItem(shift: CategoryChange, s: Source): YearShiftItem | null {
  const found = s.rows.find((row) => row.key === shift.categoryId);
  if (found === undefined) return null;
  const chip = { kind: 'merchant', id: found.key, label: found.name } as const;
  const look = findTrendLook(found.categoryId, s.ctx);
  const before = found.amount - shift.delta;
  return { id: found.key, name: found.name, now: found.amount, before, look, chip };
}
