import { bindArg } from '../../ui/bindArg';
import styles from './Passcode.module.css';

type Props = { digit: string; letters: string; onDigit: (digit: string) => void };

export function KeypadKey({ digit, letters, onDigit }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.key} onClick={bindArg(onDigit, digit)} data-glass>
      <span className={styles.digit}>{digit}</span>
      <span className={styles.letters}>{letters}</span>
    </button>
  );
}
