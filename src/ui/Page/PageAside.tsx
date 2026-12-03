import type { ReactNode } from 'react';
import styles from './Page.module.css';

export function PageAside({ children }: { children: ReactNode }): React.JSX.Element {
  return <aside className={styles.aside}>{children}</aside>;
}
