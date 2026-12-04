import type { BiometricStatus } from '../../state/lock/BiometricStatus';
import { setBiometricEnabled } from '../../state/lock/setBiometricEnabled';
import { hapticSelection } from '../../telegram/hapticSelection';
import { SwitchField } from '../../ui/Form/SwitchField';

const toggle = (enabled: boolean): void => {
  hapticSelection();
  void setBiometricEnabled(enabled);
};

export function BiometricSwitch({ biometric }: { biometric: BiometricStatus }): React.JSX.Element {
  return (
    <SwitchField
      label={`Вход по ${biometric.name}`}
      checked={biometric.enabled}
      onChange={toggle}
    />
  );
}
