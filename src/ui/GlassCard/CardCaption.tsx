import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

export function CardCaption({ children }: { children: ReactNode }): React.JSX.Element {
  return <span className={styles.caption}>{children}</span>;
}
