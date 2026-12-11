import type { ReactNode } from 'react';
import styles from './GlassCard.module.css';

type Props<T> = { items: readonly T[]; render: (item: T) => ReactNode; header?: ReactNode };

export function CardGrid<T>({ items, render, header }: Props<T>): React.JSX.Element {
  return (
    <div className={styles.gridBox}>
      {header}
      <div className={styles.grid}>{items.map(render)}</div>
    </div>
  );
}
