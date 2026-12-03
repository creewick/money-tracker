import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './GlassCard.module.css';

type CardValueProps = { unit?: string | undefined; dim?: boolean; children: ReactNode };

export function CardValue({ unit, dim = false, children }: CardValueProps): React.JSX.Element {
  return (
    <span className={cx(styles.value, dim && styles.dim)}>
      {children}
      {unit === undefined ? null : <span className={styles.unit}>{unit}</span>}
    </span>
  );
}
