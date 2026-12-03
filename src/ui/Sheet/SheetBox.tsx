import type { ReactNode } from 'react';
import styles from './Sheet.module.css';

type SheetBoxProps = { title: string; children: ReactNode };

export function SheetBox({ title, children }: SheetBoxProps): React.JSX.Element {
  return (
    <div className={styles.box} role="dialog" aria-modal="true" aria-label={title}>
      <div className={styles.sheet}>{children}</div>
    </div>
  );
}
