import { OpenedMonthContext } from './OpenedMonthContext';
import type { Screen } from './Screen';
import { ScreenPick } from './ScreenPick';

export function ScreenView({ screen }: { screen: Screen }): React.JSX.Element {
  return (
    <OpenedMonthContext.Provider value={screen.month ?? null}>
      <ScreenPick screen={screen} />
    </OpenedMonthContext.Provider>
  );
}
