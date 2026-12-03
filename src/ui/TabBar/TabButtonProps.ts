import type { TabItem } from './TabItem';

export type TabButtonProps<T extends string> = {
  tab: TabItem<T>;
  active: T;
  onSelect: (id: T) => void;
};
