import { ScreenLayers } from './ScreenLayers';
import { TabScreen } from './TabScreen';
import { useNavigation } from './useNavigation';

export function CurrentScreen(): React.JSX.Element {
  const { tab } = useNavigation();
  return (
    <>
      <TabScreen tab={tab} />
      <ScreenLayers />
    </>
  );
}
