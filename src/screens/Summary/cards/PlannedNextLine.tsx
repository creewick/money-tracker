import { formatDayMonth } from '../../../domain/format/formatDayMonth';
import { PlannedNextAmount } from './PlannedNextAmount';
import styles from './PlannedCard.module.css';

type Props = { name: string; date: string; amount: number };

export function PlannedNextLine({ name, date, amount }: Props): React.JSX.Element {
  return (
    <div className={styles.next}>
      <span className={styles.name}>{`${name}, ${formatDayMonth(date)}`}</span>
      <PlannedNextAmount amount={amount} />
    </div>
  );
}
