import type { Category } from '../../domain/categories/Category';
import type { PeriodSearchChip } from '../../domain/search/PeriodSearchChip';
import type { MerchantTotal } from '../../domain/year/MerchantTotal';
import { categoryLookup } from '../../ui/categoryLookup';
import type { YearData } from '../Year/YearData';
import type { AmountEntry } from './AmountItem';
import { searchAction } from './searchAction';

type Context = { data: YearData; period: PeriodSearchChip; categories: readonly Category[] };

export function merchantEntry(total: MerchantTotal, ctx: Context): AmountEntry {
  const { key, name, amount, categoryId } = total;
  const { color, icon } = categoryLookup(ctx.categories)(categoryId);
  const onOpen = searchAction(ctx.data, [ctx.period, { kind: 'merchant', id: key, label: name }]);
  return { key, label: name, amount, color, icon, onOpen };
}
