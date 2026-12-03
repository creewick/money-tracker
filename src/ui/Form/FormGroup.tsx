import type { ReactNode } from 'react';
import styles from './Form.module.css';

export function FormGroup({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.group}>{children}</div>;
}
