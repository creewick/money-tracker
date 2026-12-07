import type { ReactNode } from 'react';

export type CategoryGridProps = {
  items: readonly string[];
  selected: string;
  onSelect: (id: string) => void;
  label: (id: string) => string;
  render: (id: string, selected: boolean) => ReactNode;
};
