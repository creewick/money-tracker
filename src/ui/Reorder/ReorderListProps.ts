import type { ReactNode } from 'react';
import type { IdMove } from '../../domain/ordering/IdMove';

export type ReorderListProps<T> = {
  items: readonly T[];
  render: (item: T) => ReactNode;
  onMove: (move: IdMove) => void;
  onRemove: (item: T) => void;
};
