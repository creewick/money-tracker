import { bindArg } from '../../ui/bindArg';
import type { EntryContext } from './EntryContext';
import { eraseDigit } from './eraseDigit';
import type { PasscodeEntry } from './PasscodeEntry';
import { pressDigit } from './pressDigit';

type Actions = Pick<PasscodeEntry, 'press' | 'erase'>;

export function entryActions(context: EntryContext): Actions {
  const press = (digit: string): void => {
    pressDigit(context, digit);
  };
  return { press, erase: bindArg(eraseDigit, context) };
}
