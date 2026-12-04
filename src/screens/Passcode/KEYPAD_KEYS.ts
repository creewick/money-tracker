export const KEYPAD_DIGITS = [
  { digit: '1', letters: '' },
  { digit: '2', letters: 'ABC' },
  { digit: '3', letters: 'DEF' },
  { digit: '4', letters: 'GHI' },
  { digit: '5', letters: 'JKL' },
  { digit: '6', letters: 'MNO' },
  { digit: '7', letters: 'PQRS' },
  { digit: '8', letters: 'TUV' },
  { digit: '9', letters: 'WXYZ' },
] as const;

export const ZERO_KEY = { digit: '0', letters: '+' } as const;

export const ERASE_KEYS: ReadonlySet<string> = new Set(['Backspace', 'Delete']);
