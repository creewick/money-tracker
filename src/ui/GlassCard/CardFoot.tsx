import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

type Props = { foot: ReactNode; bare: boolean; lift: boolean };

export function CardFoot({ foot, bare, lift }: Props): React.JSX.Element | null {
  if (foot === undefined) return null;
  return (
    <div className={styles.foot} data-bare={bare} data-lift={lift}>
      {foot}
    </div>
  );
}
