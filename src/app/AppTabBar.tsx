import { TabBar } from '../ui/TabBar/TabBar';
import { TABS } from './tabs';
import { useNavigation } from './useNavigation';

export function AppTabBar(): React.JSX.Element {
  const { tab, selectTab } = useNavigation();
  return <TabBar tabs={TABS} active={tab} onSelect={selectTab} />;
}
