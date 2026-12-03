import { TabBar } from '../ui/TabBar/TabBar';
import { TabScreen } from './TabScreen';
import { TABS } from './tabs';
import { useTab } from './useTab';

export function App(): React.JSX.Element {
  const { tab, selectTab } = useTab();
  return (
    <>
      <TabScreen tab={tab} />
      <TabBar tabs={TABS} active={tab} onSelect={selectTab} />
    </>
  );
}
