import { AccountScreen } from '../screens/Account/AccountScreen';
import { TabScreen } from './TabScreen';
import { useNavigation } from './useNavigation';

export function CurrentScreen(): React.JSX.Element {
  const { tab, screen } = useNavigation();
  if (screen === null) return <TabScreen tab={tab} />;
  return <AccountScreen accountId={screen.accountId} />;
}
