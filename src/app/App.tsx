import { DetailsScreen } from '../screens/Details/DetailsScreen';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { useBackButton } from '../telegram/useBackButton';
import { useScreen } from './useScreen';

export function App(): React.JSX.Element {
  const { screen, goHome, openDetails } = useScreen();
  useBackButton(screen === 'home' ? null : goHome);
  if (screen === 'home') return <HomeScreen onOpen={openDetails} />;
  return <DetailsScreen onBack={goHome} />;
}
