import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './Form.module.css';

type Props = { label: string; children: ReactNode };

export function StackedPickerField({ label, children }: Props): React.JSX.Element {
  return (
    <div className={cx(styles.row, styles.stacked)}>
      <span className={styles.stackedLabel}>{label}</span>
      {children}
    </div>
  );
}
