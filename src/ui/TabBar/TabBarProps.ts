import type { TabItem } from './TabItem';

export type TabBarProps<T extends string> = {
  tabs: readonly TabItem<T>[];
  active: T;
  onSelect: (id: T) => void;
};
