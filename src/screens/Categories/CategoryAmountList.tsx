import type { Category } from '../../domain/categories/Category';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { FormGroup } from '../../ui/Form/FormGroup';
import { CategoryAmountRow } from './CategoryAmountRow';
import { categoryShareItems } from './categoryShareItems';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[] };

export function CategoryAmountList({ rows, categories }: Props): React.JSX.Element {
  return (
    <FormGroup>
      {categoryShareItems(rows, categories).map((item) => (
        <CategoryAmountRow key={item.row.categoryId} {...item} />
      ))}
    </FormGroup>
  );
}
