import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

export function CardStack({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.stack}>{children}</div>;
}
