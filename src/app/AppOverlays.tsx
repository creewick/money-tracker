import { Toast } from '../ui/Toast/Toast';
import { AppearanceSync } from './AppearanceSync';
import { LockGate } from './LockGate';

export function AppOverlays(): React.JSX.Element {
  return (
    <>
      <AppearanceSync />
      <LockGate />
      <Toast />
    </>
  );
}
