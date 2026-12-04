import { useState } from 'react';
import { bindArg } from '../../ui/bindArg';
import { ChangeVerifyPad } from './ChangeVerifyPad';
import { PasscodeSetup } from './PasscodeSetup';
import { CHANGE_SETUP_TITLES } from './SETUP_TITLES';
import { useFinishPasscodeChange } from './useFinishPasscodeChange';
import styles from './Passcode.module.css';

export function ChangePasscodeScreen(): React.JSX.Element {
  const [verified, setVerified] = useState(false);
  const finish = useFinishPasscodeChange();
  const setup = <PasscodeSetup titles={CHANGE_SETUP_TITLES} onDone={finish} />;
  const verify = <ChangeVerifyPad onVerified={bindArg(setVerified, true)} />;
  return <div className={styles.screen}>{verified ? setup : verify}</div>;
}
