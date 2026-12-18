import type { ReactNode } from 'react';
import styles from './PeriodPill.module.css';

export function PillWindow({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.window}>{children}</div>;
}
