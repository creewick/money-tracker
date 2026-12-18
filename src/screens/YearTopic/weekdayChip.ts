import { weekdayIndex } from '../../domain/dates/weekdayIndex';
import type { PeriodSearchChip } from '../../domain/search/PeriodSearchChip';
import { yearSearchChip } from '../../domain/year/yearSearchChip';
import type { YearData } from '../Year/YearData';

export function weekdayChip(
  { records, categories, year }: YearData,
  day: number,
): PeriodSearchChip {
  const onDay = records.filter((r) => weekdayIndex(r.operation.date) === day);
  return yearSearchChip({ records: onDay, categories, year, kinds: ['expense'] });
}
