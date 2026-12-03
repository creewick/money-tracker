import { Donut } from '../../charts/Donut';
import { formatAmount } from '../../domain/format/formatAmount';
import { categoryDonutParts } from '../../ui/categoryDonutParts';
import type { CategoriesData } from './CategoriesData';
import { HeroCenter } from './HeroCenter';
import { monthRows } from './monthRows';
import styles from './Categories.module.css';

type Props = { data: CategoriesData; month: string };

export function CategoriesHero({ data, month }: Props): React.JSX.Element {
  const rows = monthRows(data, month);
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return (
    <div className={styles.hero}>
      <Donut parts={categoryDonutParts(rows, data.categories)} />
      <HeroCenter value={rows.length === 0 ? null : formatAmount(total)} />
    </div>
  );
}
