import { localToday } from '../../state/localToday';
import type { SummaryInput } from './cards/SummaryInput';
import type { SummarySource } from './SummarySource';

export function summaryInputOf(source: SummarySource): SummaryInput | null {
  const { accounts, data, ...rest } = source;
  if (data === null) return null;
  return { ledger: { accounts, ...data }, today: localToday(), ...rest };
}
