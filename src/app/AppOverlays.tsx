import { Toast } from '../ui/Toast/Toast';
import { AppearanceSync } from './AppearanceSync';
import { LockGate } from './LockGate';
import { TipsKeeper } from './TipsKeeper';

export function AppOverlays(): React.JSX.Element {
  return (
    <>
      <AppearanceSync />
      <LockGate />
      <TipsKeeper />
      <Toast />
    </>
  );
}
