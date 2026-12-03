import type { ReactNode } from 'react';
import styles from './Tile.module.css';

export function TileGrid({ children }: { children: ReactNode }): React.JSX.Element {
  return <div className={styles.grid}>{children}</div>;
}
