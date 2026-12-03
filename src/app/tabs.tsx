import { BrowseIcon } from '../ui/TabBar/icons/BrowseIcon';
import { SummaryIcon } from '../ui/TabBar/icons/SummaryIcon';
import { TrendsIcon } from '../ui/TabBar/icons/TrendsIcon';
import type { TabItem } from '../ui/TabBar/TabItem';
import type { TabId } from './TabId';

export const TABS: readonly TabItem<TabId>[] = [
  { id: 'summary', label: 'Сводка', icon: <SummaryIcon /> },
  { id: 'trends', label: 'Тренды', icon: <TrendsIcon /> },
  { id: 'browse', label: 'Обзор', icon: <BrowseIcon /> },
];
