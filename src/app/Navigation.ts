import type { LeaveMotion } from './LeaveMotion';
import type { Screen } from './Screen';
import type { TabId } from './TabId';

export type Navigation = {
  tab: TabId;
  screens: readonly Screen[];
  screen: Screen | null;
  leave: LeaveMotion;
  selectTab: (tab: TabId) => void;
  open: (screen: Screen) => void;
  back: () => void;
  dismiss: () => void;
};
