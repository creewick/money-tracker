import type { DayGroup } from '../../domain/search/DayGroup';
import { DayHeader } from './DayHeader';
import { DayRows } from './DayRows';
import styles from './OperationList.module.css';

type Props = { group: DayGroup; today: string };

export function DayBlock({ group, today }: Props): React.JSX.Element {
  return (
    <section className={styles.block}>
      <DayHeader group={group} today={today} />
      <DayRows group={group} />
    </section>
  );
}
