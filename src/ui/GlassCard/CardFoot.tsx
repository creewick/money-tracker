import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

type Props = { foot: ReactNode; beside: boolean };

export function CardFoot({ foot, beside }: Props): React.JSX.Element | null {
  if (foot === undefined) return null;
  return (
    <div className={styles.foot} data-beside={beside}>
      {foot}
    </div>
  );
}
