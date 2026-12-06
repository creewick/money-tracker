import { StatChevron } from './StatChevron';
import styles from './IncomeExpense.module.css';

type Props = { color: string; label: string; chevron: boolean };

export function StatLabel({ color, label, chevron }: Props): React.JSX.Element {
  return (
    <span className={styles.statLabel} style={{ '--c': color }}>
      {label}
      {chevron ? <StatChevron /> : null}
    </span>
  );
}
