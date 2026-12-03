import type { ReactNode } from 'react';

export type WheelProps<T extends string> = {
  items: readonly T[];
  selected: T;
  onSelect: (item: T) => void;
  label: (item: T) => string;
  render: (item: T, selected: boolean) => ReactNode;
};
