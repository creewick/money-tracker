import type { ReactNode } from 'react';
import { useRegisteredScroller } from './useRegisteredScroller';
import styles from './Scroller.module.css';

type Props = { split?: boolean; children: ReactNode };

export function Scroller({ split = false, children }: Props): React.JSX.Element {
  return (
    <div ref={useRegisteredScroller()} className={styles.scroller} data-split={split}>
      {children}
    </div>
  );
}
