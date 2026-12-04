import { formatFullDate } from '../../domain/format/formatFullDate';
import { onValue } from './onValue';
import styles from './Form.module.css';

type Props = { label: string; value: string; onChange: (value: string) => void };

export function DateField({ label, value, onChange }: Props): React.JSX.Element {
  const input = { type: 'date', className: styles.dateInput, value, 'aria-label': label } as const;
  return (
    <label className={styles.row}>
      <span className={styles.grow}>{label}</span>
      <span className={styles.value}>{formatFullDate(value)}</span>
      <input {...input} onChange={onValue(onChange)} />
    </label>
  );
}
