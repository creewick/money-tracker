import type { Category } from '../../../domain/categories/Category';
import { upcomingItems } from '../../../domain/plans/upcomingItems';
import type { PlannedCardProps } from './PlannedCardProps';
import { PlannedRow } from './PlannedRow';
import { plannedNextLines } from './plannedNextLines';
import styles from './OperationsFoot.module.css';

type Props = PlannedCardProps & { categories: readonly Category[]; count: number };

export function PlannedRows({ input, month, categories, count }: Props): React.JSX.Element {
  const lines = plannedNextLines(upcomingItems(input, month), count);
  if (lines.length === 0) return <span>Платежей до конца месяца нет</span>;
  const rows = lines.map((line) => (
    <PlannedRow key={`${line.date}:${line.name}`} {...{ line, categories }} />
  ));
  return <div className={styles.lines}>{rows}</div>;
}
