import type { Screen } from './Screen';
import type { TabId } from './TabId';

export type Route = { tab: TabId; screen: Screen | null };
