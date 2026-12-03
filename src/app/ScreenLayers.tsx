import { EnteringLayer } from './EnteringLayer';
import { LeavingLayer } from './LeavingLayer';
import { useLeavingScreen } from './useLeavingScreen';
import { useNavigation } from './useNavigation';

export function ScreenLayers(): React.JSX.Element {
  const { screen } = useNavigation();
  const { leaving, clear } = useLeavingScreen(screen);
  return (
    <>
      <EnteringLayer screen={screen} />
      <LeavingLayer screen={leaving} onDone={clear} />
    </>
  );
}
