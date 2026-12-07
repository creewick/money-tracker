import type { ReactNode } from 'react';
import { TWO_COLUMNS_QUERY } from '../TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../useMediaQuery';
import { CardColumns } from './CardColumns';
import { CardStack } from './CardStack';

type Props<T> = { items: readonly T[]; render: (item: T) => ReactNode; header?: ReactNode };

export function CardGrid<T>({ items, render, header }: Props<T>): React.JSX.Element {
  const twoColumns = useMediaQuery(TWO_COLUMNS_QUERY);
  const cards = items.map(render);
  if (twoColumns) return <CardColumns header={header} cards={cards} />;
  return <CardStack>{[header, cards]}</CardStack>;
}
