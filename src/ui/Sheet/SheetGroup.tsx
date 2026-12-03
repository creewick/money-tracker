import type { ReactNode } from 'react';
import styles from './Sheet.module.css';

export function SheetGroup({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.group}>{children}</div>;
}
