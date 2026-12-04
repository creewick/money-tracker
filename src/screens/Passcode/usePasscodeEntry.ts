import { useState } from 'react';
import { bindArg } from '../../ui/bindArg';
import { entryActions } from './entryActions';
import type { EntryState } from './EntryState';
import type { PasscodeEntry } from './PasscodeEntry';
import type { SubmitCode } from './SubmitCode';
import { useDigitKeys } from './useDigitKeys';

const EMPTY: EntryState = { code: '', shaking: false };

export function usePasscodeEntry(submit: SubmitCode, disabled: boolean): PasscodeEntry {
  const [state, setState] = useState(EMPTY);
  const actions = entryActions({ state, setState, submit, disabled });
  useDigitKeys(actions);
  return { ...state, ...actions, stopShaking: bindArg(setState, EMPTY) };
}
