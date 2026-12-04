import { EraseKey } from './EraseKey';
import { Keypad } from './Keypad';
import { PasscodeHeader } from './PasscodeHeader';
import type { PasscodePadProps } from './PasscodePadProps';
import { usePasscodeEntry } from './usePasscodeEntry';
import styles from './Passcode.module.css';

export function PasscodePad(props: PasscodePadProps): React.JSX.Element {
  const entry = usePasscodeEntry(props.onSubmit, props.disabled ?? false);
  return (
    <div className={styles.pad}>
      <PasscodeHeader title={props.title} message={props.message} entry={entry} />
      <Keypad onDigit={entry.press} left={props.left} right={<EraseKey entry={entry} />} />
      <div className={styles.footer}>{props.footer}</div>
    </div>
  );
}
