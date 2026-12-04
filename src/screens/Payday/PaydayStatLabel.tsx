import type { ReactNode } from 'react';
import styles from './Payday.module.css';

type Props = { color: string; children: ReactNode };

export function PaydayStatLabel({ color, children }: Props): React.JSX.Element {
  return (
    <span className={styles.statLabel} style={{ '--c': color }}>
      {children}
    </span>
  );
}
