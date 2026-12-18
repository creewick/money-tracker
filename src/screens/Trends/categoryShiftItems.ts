import { categoryShifts } from '../../domain/overview/categoryShifts';
import { sumYearCategories } from '../../domain/year/sumYearCategories';
import { previousYear } from '../Year/previousYear';
import { categoryShiftItem } from './categoryShiftItem';
import type { YearShiftItem } from './YearShiftItem';
import type { YearShiftSource } from './YearShiftSource';

const SHOWN = 5;

export function categoryShiftItems({ data, ctx }: YearShiftSource): YearShiftItem[] {
  const { operations, categories, year } = data;
  const rows = sumYearCategories({ operations, categories, year, flow: 'expense' });
  const before = { operations, categories, year: previousYear(year), flow: 'expense' } as const;
  const shifts = categoryShifts(rows, sumYearCategories(before)).slice(0, SHOWN);
  return shifts.map((shift) => categoryShiftItem(shift, { rows, ctx }));
}
