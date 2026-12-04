import type { ReactNode } from 'react';
import { ZERO_KEY } from './KEYPAD_KEYS';
import { KeypadDigits } from './KeypadDigits';
import { KeypadKey } from './KeypadKey';
import styles from './Passcode.module.css';

type Props = { onDigit: (digit: string) => void; left: ReactNode; right: ReactNode };

export function Keypad({ onDigit, left, right }: Props): React.JSX.Element {
  return (
    <div className={styles.keypad}>
      <KeypadDigits onDigit={onDigit} />
      <div className={styles.side}>{left}</div>
      <KeypadKey {...ZERO_KEY} onDigit={onDigit} />
      <div className={styles.side}>{right}</div>
    </div>
  );
}
