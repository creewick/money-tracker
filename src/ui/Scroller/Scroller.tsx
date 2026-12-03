import type { ReactNode } from 'react';
import { useRegisteredScroller } from './useRegisteredScroller';
import styles from './Scroller.module.css';

export function Scroller({ children }: { children: ReactNode }): React.JSX.Element {
  return (
    <div ref={useRegisteredScroller()} className={styles.scroller}>
      {children}
    </div>
  );
}
