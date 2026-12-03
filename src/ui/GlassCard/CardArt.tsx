import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

export function CardArt({ art }: { art: ReactNode }): React.JSX.Element {
  return (
    <div className={styles.art} aria-hidden="true">
      {art === undefined ? <i className={styles.phArt} /> : art}
    </div>
  );
}
