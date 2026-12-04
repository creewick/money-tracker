import { LockScreen } from '../screens/Passcode/LockScreen';
import { LockUnavailable } from '../screens/Passcode/LockUnavailable';
import { SetupScreen } from '../screens/Passcode/SetupScreen';
import type { LockStatus } from '../state/lock/LockStatus';

const VIEWS: Record<LockStatus, (() => React.JSX.Element) | null> = {
  loading: null,
  unavailable: LockUnavailable,
  setup: SetupScreen,
  locked: LockScreen,
  open: null,
};

export function LockView({ status }: { status: LockStatus }): React.JSX.Element | null {
  const View = VIEWS[status];
  return View === null ? null : <View />;
}
