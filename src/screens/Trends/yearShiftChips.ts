import type { SearchChip } from '../../domain/search/SearchChip';
import { yearSearchChip } from '../../domain/year/yearSearchChip';
import type { YearData } from '../Year/YearData';

export function yearShiftChips(chip: SearchChip, data: YearData): SearchChip[] {
  const { records, categories, year } = data;
  return [yearSearchChip({ records, categories, year, kinds: ['expense'] }), chip];
}
