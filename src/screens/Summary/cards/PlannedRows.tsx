import type { Category } from '../../../domain/categories/Category';
import { upcomingItems } from '../../../domain/plans/upcomingItems';
import type { PlannedCardProps } from './PlannedCardProps';
import type { PlannedLine } from './PlannedLine';
import { PlannedRow } from './PlannedRow';
import { plannedNextLines } from './plannedNextLines';
import styles from './OperationsFoot.module.css';

type ListProps = { lines: PlannedLine[]; categories: readonly Category[]; spaced: boolean };

type Props = PlannedCardProps & {
  categories: readonly Category[];
  count: number;
  spaced?: boolean;
};

function PlannedList({ lines, categories, spaced }: ListProps): React.JSX.Element {
  const rows = lines.map((line) => (
    <PlannedRow key={`${line.date}:${line.name}`} {...{ line, categories }} />
  ));
  return (
    <div className={styles.lines} data-spaced={spaced}>
      {rows}
    </div>
  );
}

export function PlannedRows({ input, month, count, ...rest }: Props): React.JSX.Element {
  const lines = plannedNextLines(upcomingItems(input, month), count);
  if (lines.length === 0) return <span>Платежей до конца месяца нет</span>;
  return <PlannedList lines={lines} categories={rest.categories} spaced={rest.spaced === true} />;
}
