import { TabBar } from '../ui/TabBar/TabBar';
import { pressTab } from './pressTab';
import type { TabId } from './TabId';
import { TABS } from './tabs';
import { useNavigation } from './useNavigation';

export function AppTabBar(): React.JSX.Element {
  const navigation = useNavigation();
  const onSelect = (tab: TabId): void => {
    pressTab(tab, navigation);
  };
  return <TabBar tabs={TABS} active={navigation.tab} onSelect={onSelect} />;
}
