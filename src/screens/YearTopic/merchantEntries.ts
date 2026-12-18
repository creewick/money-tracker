import { sumYearMerchants } from '../../domain/year/sumYearMerchants';
import { yearSearchChip } from '../../domain/year/yearSearchChip';
import type { YearData } from '../Year/YearData';
import type { AmountEntry } from './AmountItem';
import { MERCHANTS_SHOWN } from './MERCHANTS_SHOWN';
import { merchantEntry } from './merchantEntry';

export function merchantEntries(data: YearData): AmountEntry[] {
  const { records, categories, year } = data;
  const period = yearSearchChip({ records, categories, year, kinds: ['expense'] });
  return sumYearMerchants(data)
    .slice(0, MERCHANTS_SHOWN)
    .map((total) => merchantEntry(total, { data, period, categories }));
}
