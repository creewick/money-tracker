import type { ReactNode } from 'react';
import { PillWindow } from './PillWindow';
import { touchHandlers } from './touchHandlers';
import styles from './PeriodPill.module.css';

type Props = { active: boolean; onTouch: () => void; children: ReactNode };

export function PillSurface({ active, onTouch, children }: Props): React.JSX.Element {
  return (
    <div className={styles.pill} data-active={active} {...touchHandlers(onTouch)}>
      <span className={styles.marker} />
      <PillWindow>{children}</PillWindow>
    </div>
  );
}
