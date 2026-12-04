import { AppOverlays } from './AppOverlays';
import { AppTabBar } from './AppTabBar';
import { CurrentScreen } from './CurrentScreen';
import { NavigationContext } from './NavigationContext';
import { useAppNavigation } from './useAppNavigation';

export function App(): React.JSX.Element {
  const navigation = useAppNavigation();
  return (
    <NavigationContext value={navigation}>
      <CurrentScreen />
      <AppTabBar />
      <AppOverlays />
    </NavigationContext>
  );
}
