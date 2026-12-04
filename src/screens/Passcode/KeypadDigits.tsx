import { KEYPAD_DIGITS } from './KEYPAD_KEYS';
import { KeypadKey } from './KeypadKey';

export function KeypadDigits({ onDigit }: { onDigit: (digit: string) => void }): React.JSX.Element {
  return (
    <>
      {KEYPAD_DIGITS.map((key) => (
        <KeypadKey key={key.digit} {...key} onDigit={onDigit} />
      ))}
    </>
  );
}
