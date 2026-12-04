import { unlockWithPasscode } from '../../state/lock/unlockWithPasscode';
import { ForgotPasscodeLink } from './ForgotPasscodeLink';
import { LockBiometricKey } from './LockBiometricKey';
import { PasscodePad } from './PasscodePad';
import { useLockoutStatus } from './useLockoutStatus';

const LOCK_PAD = {
  title: 'Введите код-пароль',
  onSubmit: unlockWithPasscode,
  left: <LockBiometricKey />,
  footer: <ForgotPasscodeLink />,
};

export function LockScreen(): React.JSX.Element {
  const { message, locked } = useLockoutStatus();
  return <PasscodePad {...LOCK_PAD} message={message} disabled={locked} />;
}
