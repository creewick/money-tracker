import type { EntryState } from './EntryState';
import type { SubmitCode } from './SubmitCode';

export type EntryContext = {
  state: EntryState;
  setState: (state: EntryState) => void;
  submit: SubmitCode;
  disabled: boolean;
};
