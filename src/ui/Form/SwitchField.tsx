import { onChecked } from './onChecked';
import styles from './Form.module.css';

type SwitchFieldProps = { label: string; checked: boolean; onChange: (checked: boolean) => void };

export function SwitchField({ label, checked, onChange }: SwitchFieldProps): React.JSX.Element {
  const attributes = { type: 'checkbox', role: 'switch', className: styles.switch } as const;
  return (
    <label className={styles.row}>
      <span className={styles.grow}>{label}</span>
      <input {...attributes} checked={checked} onChange={onChecked(onChange)} />
    </label>
  );
}
