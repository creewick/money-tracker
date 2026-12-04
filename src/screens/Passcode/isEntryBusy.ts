import { PASSCODE } from '../../domain/passcode/PASSCODE';
import type { EntryContext } from './EntryContext';

export function isEntryBusy({ state, disabled }: EntryContext): boolean {
  return disabled || state.shaking || state.code.length === PASSCODE.length;
}
