import type { Category } from '../../../domain/categories/Category';
import { formatAmount } from '../../../domain/format/formatAmount';
import { NBSP } from '../../../domain/format/NBSP';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';
import { sharePercent } from './sharePercent';
import styles from './CategoryTop.module.css';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[] };

function TopFigures({ item, rows }: { item: CategoryAmount; rows: readonly CategoryAmount[] }) {
  return (
    <div className={styles.figures}>
      <span className={styles.amount}>{`${formatAmount(item.amount)}${NBSP}₸`}</span>
      <span className={styles.percent}>{`${String(sharePercent(item, rows))}%`}</span>
    </div>
  );
}

function TopHead({ category }: { category: Category }): React.JSX.Element {
  const { color, icon, name } = category;
  return (
    <div className={styles.head}>
      <IconChip color={color} icon={icon} solid />
      <span className={styles.name}>{name}</span>
    </div>
  );
}

export function CategoryTop({ rows, categories }: Props): React.JSX.Element | null {
  const item = rows[0];
  if (item === undefined) return null;
  return (
    <div className={styles.top}>
      <TopHead category={categoryLookup(categories)(item.categoryId)} />
      <TopFigures item={item} rows={rows} />
    </div>
  );
}
