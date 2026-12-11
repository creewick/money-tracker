import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

type Props = { foot: ReactNode; fill: boolean };

export function CardFoot({ foot, fill }: Props): React.JSX.Element | null {
  if (foot === undefined) return null;
  return (
    <div className={styles.foot} data-fill={fill}>
      {foot}
    </div>
  );
}
