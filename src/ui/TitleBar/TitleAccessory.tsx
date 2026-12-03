import type { ReactNode } from 'react';
import styles from './TitleBar.module.css';

export function TitleAccessory({ children }: { children: ReactNode }): React.JSX.Element | null {
  if (children === undefined) return null;
  return <div className={styles.accessory}>{children}</div>;
}
