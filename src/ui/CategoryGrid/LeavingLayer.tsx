import type { ReactNode } from 'react';
import styles from './CategoryGrid.module.css';

export function LeavingLayer({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <span className={styles.leaving} aria-hidden="true">
      {children}
    </span>
  );
}
