import { formatSignedAmount } from '../../domain/format/formatSignedAmount';
import styles from './IncomeExpense.module.css';

const THREE_DIGITS_FROM = 100;

export function PercentText({ percent }: { percent: number }): React.JSX.Element {
  return (
    <span className={styles.percent} data-long={Math.abs(percent) >= THREE_DIGITS_FROM}>
      {`${formatSignedAmount(percent)}%`}
    </span>
  );
}
