import type { Screen } from './Screen';
import { ScreenLayer } from './ScreenLayer';
import { screenKey } from './screenKey';

export function EnteringLayers({ screens }: { screens: readonly Screen[] }): React.JSX.Element {
  const layers = screens.map((screen, depth) => (
    <ScreenLayer key={screenKey(screen, depth)} screen={screen} motion="enter" />
  ));
  return <>{layers}</>;
}
