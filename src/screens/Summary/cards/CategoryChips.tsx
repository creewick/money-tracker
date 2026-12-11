import type { Category } from '../../../domain/categories/Category';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';
import styles from './CategoryChips.module.css';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[]; count: number };

export function CategoryChips({ rows, categories, count }: Props): React.JSX.Element {
  const find = categoryLookup(categories);
  const chips = rows.slice(0, count).map(({ categoryId }) => {
    const { color, icon } = find(categoryId);
    return <IconChip key={categoryId} color={color} icon={icon} solid />;
  });
  return <div className={styles.chips}>{chips}</div>;
}
