import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

export function CardFoot({ foot }: { foot: ReactNode }): React.JSX.Element | null {
  if (foot === undefined) return null;
  return <div className={styles.foot}>{foot}</div>;
}
