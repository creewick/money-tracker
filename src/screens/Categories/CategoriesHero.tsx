import { Donut } from '../../charts/Donut';
import { monthOf } from '../../domain/dates/monthOf';
import { formatAmount } from '../../domain/format/formatAmount';
import { formatMonthName } from '../../domain/format/formatMonthName';
import type { CategoryAmount } from '../../domain/summary/CategoryAmount';
import { categoryDonutParts } from '../../ui/categoryDonutParts';
import type { SummaryInput } from '../Summary/cards/SummaryInput';
import { HeroCenter } from './HeroCenter';
import styles from './Categories.module.css';

type Props = { rows: readonly CategoryAmount[]; input: SummaryInput };

export function CategoriesHero({ rows, input }: Props): React.JSX.Element {
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return (
    <div className={styles.hero}>
      <Donut parts={categoryDonutParts(rows, input.categories)} />
      <HeroCenter value={formatAmount(total)} caption={formatMonthName(monthOf(input.today))} />
    </div>
  );
}
