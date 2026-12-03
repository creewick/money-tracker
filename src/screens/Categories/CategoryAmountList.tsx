import type { Category } from '../../domain/categories/Category';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { FormGroup } from '../../ui/Form/FormGroup';
import { CategoryAmountRow } from './CategoryAmountRow';
import { categoryShareItems } from './categoryShareItems';
import { useCategorySearch } from './useCategorySearch';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[]; month: string };

export function CategoryAmountList({ rows, categories, month }: Props): React.JSX.Element {
  const search = useCategorySearch(month);
  return (
    <FormGroup>
      {categoryShareItems(rows, categories).map((item) => (
        <CategoryAmountRow key={item.row.categoryId} item={item} onOpen={search} />
      ))}
    </FormGroup>
  );
}
