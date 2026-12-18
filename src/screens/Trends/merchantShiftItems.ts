import { categoryShifts } from '../../domain/overview/categoryShifts';
import type { MerchantTotal } from '../../domain/year/MerchantTotal';
import { sumYearMerchants } from '../../domain/year/sumYearMerchants';
import { previousYear } from '../Year/previousYear';
import { merchantShiftItem } from './merchantShiftItem';
import type { YearShiftItem } from './YearShiftItem';
import type { YearShiftSource } from './YearShiftSource';

const SHOWN = 4;

const asAmount = ({ key, amount }: MerchantTotal): { categoryId: string; amount: number } => ({
  categoryId: key,
  amount,
});

export function merchantShiftItems({ data, ctx }: YearShiftSource): YearShiftItem[] {
  const { records, categories, merchants, year } = data;
  const rows = sumYearMerchants({ records, categories, merchants, year });
  const before = sumYearMerchants({ records, categories, merchants, year: previousYear(year) });
  const shifts = categoryShifts(rows.map(asAmount), before.map(asAmount)).slice(0, SHOWN);
  return shifts.flatMap((shift) => merchantShiftItem(shift, { rows, ctx }) ?? []);
}
