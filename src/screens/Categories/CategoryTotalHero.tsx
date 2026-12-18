import { Donut } from '../../charts/Donut';
import type { Category } from '../../domain/categories/Category';
import { formatAmount } from '../../domain/format/formatAmount';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { categoryDonutParts } from '../../ui/categoryDonutParts';
import { HeroCenter } from './HeroCenter';
import styles from './Categories.module.css';

type Props = { rows: readonly CategoryAmount[]; categories: readonly Category[] };

export function CategoryTotalHero({ rows, categories }: Props): React.JSX.Element {
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return (
    <div className={styles.hero}>
      <Donut parts={categoryDonutParts(rows, categories)} />
      <HeroCenter value={rows.length === 0 ? null : formatAmount(total)} />
    </div>
  );
}
