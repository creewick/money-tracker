import { PASSCODE } from './PASSCODE';

export function appendDigit(code: string, digit: string): string {
  return code.length < PASSCODE.length ? `${code}${digit}` : code;
}
