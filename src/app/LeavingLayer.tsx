import type { Screen } from './Screen';
import { ScreenLayer } from './ScreenLayer';

type Props = { screen: Screen | null; onDone: () => void };

export function LeavingLayer({ screen, onDone }: Props): React.JSX.Element | null {
  if (screen === null) return null;
  return <ScreenLayer screen={screen} motion="leave" onDone={onDone} />;
}
