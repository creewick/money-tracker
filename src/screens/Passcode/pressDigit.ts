import { appendDigit } from '../../domain/passcode/appendDigit';
import { PASSCODE } from '../../domain/passcode/PASSCODE';
import { hapticNotify } from '../../telegram/hapticNotify';
import type { EntryContext } from './EntryContext';
import { isEntryBusy } from './isEntryBusy';

export function pressDigit(context: EntryContext, digit: string): void {
  if (isEntryBusy(context)) return;
  const code = appendDigit(context.state.code, digit);
  context.setState({ code, shaking: false });
  if (code.length === PASSCODE.length) void checkCode(context, code);
}

async function checkCode({ submit, setState }: EntryContext, code: string): Promise<void> {
  if (await submit(code)) return;
  hapticNotify('error');
  setState({ code, shaking: true });
}
