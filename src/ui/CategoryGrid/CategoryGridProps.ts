import type { ReactNode } from 'react';

export type CategoryGridProps = {
  items: readonly string[];
  below?: readonly string[];
  onAdd?: (() => void) | undefined;
  selected: string;
  chosen?: readonly string[];
  onSelect: (id: string) => void;
  label: (id: string) => string;
  render: (id: string, selected: boolean) => ReactNode;
};
