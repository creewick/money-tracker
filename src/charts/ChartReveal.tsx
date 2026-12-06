import { useState, type ReactNode } from 'react';
import { cx } from '../ui/cx';
import styles from './chartReveal.module.css';

type Props = { bleed: number; play?: boolean; children: ReactNode };

export function ChartReveal({ bleed, play = true, children }: Props): React.JSX.Element {
  const [playing] = useState(play);
  const still = playing ? undefined : styles.still;
  return (
    <div className={cx(styles.mask, still)} style={{ '--bleed': `${String(bleed)}px` }}>
      <div className={cx(styles.content, still)}>{children}</div>
    </div>
  );
}
