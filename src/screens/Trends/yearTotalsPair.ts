import type { MonthTotals } from '../../domain/summary/MonthTotals';
import { sumYearMonths } from '../../domain/year/sumYearMonths';
import { sumYearTotals } from '../../domain/year/sumYearTotals';
import { previousYear } from '../Year/previousYear';
import type { YearData } from '../Year/YearData';
import type { TotalsPair } from './TotalsPair';

export function yearTotalsPair(data: YearData, flow: 'expense' | 'income'): TotalsPair {
  const at = (year: string): MonthTotals =>
    sumYearTotals(sumYearMonths(data.operations, data.categories, year));
  const pick = (t: MonthTotals): number => (flow === 'income' ? t.income : t.expenses);
  return { now: pick(at(data.year)), before: pick(at(previousYear(data.year))) };
}
