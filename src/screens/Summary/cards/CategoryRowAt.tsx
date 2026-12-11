import type { Category } from '../../../domain/categories/Category';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../../ui/categoryLookup';
import { CategoryRow } from './CategoryRow';
import { sharePercent } from './sharePercent';

type Props = {
  item: CategoryAmount;
  rows: readonly CategoryAmount[];
  categories: readonly Category[];
};

export function CategoryRowAt({ item, rows, categories }: Props): React.JSX.Element {
  const category = categoryLookup(categories)(item.categoryId);
  return <CategoryRow {...{ category, amount: item.amount, percent: sharePercent(item, rows) }} />;
}
