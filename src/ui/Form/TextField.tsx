import { onValue } from './onValue';
import styles from './Form.module.css';

type TextFieldProps = { label: string; value: string; onChange: (value: string) => void };

export function TextField({ label, value, onChange }: TextFieldProps): React.JSX.Element {
  return (
    <label className={styles.row}>
      <span>{label}</span>
      <input className={styles.input} value={value} onChange={onValue(onChange)} />
    </label>
  );
}
