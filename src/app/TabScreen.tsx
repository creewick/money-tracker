import { BrowseScreen } from '../screens/Browse/BrowseScreen';
import { SummaryScreen } from '../screens/Summary/SummaryScreen';
import { TrendsScreen } from '../screens/Trends/TrendsScreen';
import type { TabId } from './TabId';

const SCREENS: Record<TabId, () => React.JSX.Element> = {
  summary: SummaryScreen,
  trends: TrendsScreen,
  browse: BrowseScreen,
};

export function TabScreen({ tab }: { tab: TabId }): React.JSX.Element {
  const Screen = SCREENS[tab];
  return <Screen />;
}
