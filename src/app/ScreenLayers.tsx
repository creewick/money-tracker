import { EnteringLayers } from './EnteringLayers';
import { LeavingLayer } from './LeavingLayer';
import { useLeavingScreen } from './useLeavingScreen';
import { useNavigation } from './useNavigation';

export function ScreenLayers(): React.JSX.Element {
  const { screens, leave } = useNavigation();
  const { leaving, clear } = useLeavingScreen(screens, leave);
  return (
    <>
      <EnteringLayers screens={screens} />
      <LeavingLayer screen={leaving} onDone={clear} />
    </>
  );
}
