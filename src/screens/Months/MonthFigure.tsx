import { MonthValue } from './MonthValue';
import styles from './Months.module.css';

export function MonthFigure({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <>
      <span className={styles.label}>{label}</span>
      <MonthValue value={value} />
    </>
  );
}
