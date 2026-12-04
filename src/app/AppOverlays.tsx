import { Toast } from '../ui/Toast/Toast';
import { LockGate } from './LockGate';

export function AppOverlays(): React.JSX.Element {
  return (
    <>
      <LockGate />
      <Toast />
    </>
  );
}
