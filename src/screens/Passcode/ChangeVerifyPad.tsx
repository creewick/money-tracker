import { checkPasscode } from '../../state/lock/checkPasscode';
import { PasscodePad } from './PasscodePad';
import { useLockoutStatus } from './useLockoutStatus';

type Props = { onVerified: () => void };

export function ChangeVerifyPad({ onVerified }: Props): React.JSX.Element {
  const { message, locked } = useLockoutStatus();
  const verify = async (code: string): Promise<boolean> => {
    const matches = await checkPasscode(code);
    if (matches) onVerified();
    return matches;
  };
  const pad = { message, disabled: locked, onSubmit: verify };
  return <PasscodePad title="Введите старый код-пароль" {...pad} />;
}
