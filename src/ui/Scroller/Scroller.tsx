import type { ReactNode } from 'react';
import styles from './Scroller.module.css';

export function Scroller({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.scroller}>{children}</div>;
}
