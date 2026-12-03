import { formatAmount } from '../../domain/format/formatAmount';
import styles from './Operations.module.css';

export function FigureValue({ value }: { value: number }): React.JSX.Element {
  return (
    <span className={styles.value}>
      {formatAmount(value)}
      <span className={styles.unit}>₸</span>
    </span>
  );
}
