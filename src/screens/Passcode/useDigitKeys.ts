import { useEffect } from 'react';
import { ERASE_KEYS } from './KEYPAD_KEYS';
import type { PasscodeEntry } from './PasscodeEntry';

const DIGIT = /^\d$/;

type Keys = Pick<PasscodeEntry, 'press' | 'erase'>;

export function useDigitKeys({ press, erase }: Keys): void {
  useEffect(() => listenDigitKeys({ press, erase }), [press, erase]);
}

function listenDigitKeys({ press, erase }: Keys): () => void {
  const onKey = (event: KeyboardEvent): void => {
    if (DIGIT.test(event.key)) press(event.key);
    else if (ERASE_KEYS.has(event.key)) erase();
  };
  window.addEventListener('keydown', onKey);
  return () => {
    window.removeEventListener('keydown', onKey);
  };
}
