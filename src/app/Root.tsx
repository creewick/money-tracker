import { AppOverlays } from './AppOverlays';
import { SuspendedApp } from './SuspendedApp';
import { useShellEffects } from './useShellEffects';

export function Root(): React.JSX.Element {
  useShellEffects();
  return (
    <>
      <SuspendedApp />
      <AppOverlays />
    </>
  );
}
