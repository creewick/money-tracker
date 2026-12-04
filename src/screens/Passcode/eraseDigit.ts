import type { EntryContext } from './EntryContext';
import { isEntryBusy } from './isEntryBusy';

export function eraseDigit(context: EntryContext): void {
  if (isEntryBusy(context)) return;
  context.setState({ code: context.state.code.slice(0, -1), shaking: false });
}
