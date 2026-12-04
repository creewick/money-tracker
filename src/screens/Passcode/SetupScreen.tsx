import { openApp } from '../../state/lock/openApp';
import { PasscodeSetup } from './PasscodeSetup';
import { saveNewPasscode } from './saveNewPasscode';
import { FIRST_SETUP_TITLES } from './SETUP_TITLES';

const finish = async (code: string): Promise<void> => {
  if (await saveNewPasscode(code)) openApp();
};

export function SetupScreen(): React.JSX.Element {
  return <PasscodeSetup titles={FIRST_SETUP_TITLES} onDone={finish} />;
}
