import type { ReactNode } from 'react';
import styles from './Form.module.css';

type Props = { label: string; children: ReactNode };

export function PickerField({ label, children }: Props): React.JSX.Element {
  return (
    <div className={styles.row}>
      <span className={styles.pickerLabel}>{label}</span>
      <div className={styles.picker}>{children}</div>
    </div>
  );
}
