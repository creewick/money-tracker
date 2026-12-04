import type { LeaveMotion } from './LeaveMotion';
import type { Screen } from './Screen';
import type { TabId } from './TabId';

export type Route = { tab: TabId; screens: readonly Screen[]; leave: LeaveMotion };
