import type { Screen } from './Screen';
import { ScreenLayer } from './ScreenLayer';
import { screenKey } from './screenKey';

export function EnteringLayer({ screen }: { screen: Screen | null }): React.JSX.Element | null {
  if (screen === null) return null;
  return <ScreenLayer key={screenKey(screen)} screen={screen} motion="enter" />;
}
