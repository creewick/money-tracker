import type { Category } from '../../domain/categories/Category';
import type { YearFlow } from '../../domain/year/YearFlow';
import { yearSearchChip } from '../../domain/year/yearSearchChip';
import type { YearData } from '../Year/YearData';

type Open = (category: Category) => void;

export function useYearCategorySearch(data: YearData, flow: YearFlow): Open {
  const { records, categories, year, open } = data;
  const period = yearSearchChip({ records, categories, year, kinds: [flow] });
  return ({ id, name }) => {
    open({ name: 'search', chips: [period, { kind: 'category', id, label: name }] });
  };
}
