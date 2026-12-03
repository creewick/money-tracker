import type { Screen } from './Screen';
import type { TabId } from './TabId';

export type Navigation = {
  tab: TabId;
  screens: readonly Screen[];
  screen: Screen | null;
  selectTab: (tab: TabId) => void;
  open: (screen: Screen) => void;
  back: () => void;
};
