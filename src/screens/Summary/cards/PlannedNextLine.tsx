import { formatShortDate } from '../../../domain/format/formatShortDate';
import { PlannedNextAmount } from './PlannedNextAmount';
import styles from './PlannedCard.module.css';

type Props = { name: string; date: string; amount: number };

export function PlannedNextLine({ name, date, amount }: Props): React.JSX.Element {
  return (
    <div className={styles.next}>
      <span className={styles.name}>{`${name}, ${formatShortDate(date)}`}</span>
      <PlannedNextAmount amount={amount} />
    </div>
  );
}
