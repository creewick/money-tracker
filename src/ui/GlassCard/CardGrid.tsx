import type { ReactNode } from 'react';
import { TWO_COLUMNS_QUERY } from '../TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../useMediaQuery';
import { CardStack } from './CardStack';
import styles from './GlassCard.module.css';

type Props<T> = { items: readonly T[]; render: (item: T) => ReactNode };

export function CardGrid<T>({ items, render }: Props<T>): React.JSX.Element {
  const twoColumns = useMediaQuery(TWO_COLUMNS_QUERY);
  if (!twoColumns) return <CardStack>{items.map(render)}</CardStack>;
  return (
    <div className={styles.columns}>
      <CardStack>{items.filter((_, index) => index % 2 === 0).map(render)}</CardStack>
      <CardStack>{items.filter((_, index) => index % 2 === 1).map(render)}</CardStack>
    </div>
  );
}
