import { sumYearWeekdays } from '../../domain/year/sumYearWeekdays';
import type { YearData } from '../Year/YearData';
import type { AmountEntry } from './AmountItem';
import { weekdayEntry } from './weekdayEntry';

export function weekdayEntries(data: YearData): AmountEntry[] {
  const { operations, categories, year } = data;
  const totals = sumYearWeekdays(operations, categories, year);
  return totals.map((amount, day) => weekdayEntry(amount, day, data));
}
