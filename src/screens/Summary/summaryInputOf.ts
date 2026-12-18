import { localToday } from '../../state/localToday';
import type { SummaryInput } from './cards/SummaryInput';
import type { SummarySource } from './SummarySource';

export function summaryInputOf(source: SummarySource): SummaryInput | null {
  const { accounts, data, forecast, ...rest } = source;
  if (data === null) return null;
  const timeline = forecast?.timeline ?? null;
  const ledger = { accounts, ...data };
  return { ledger, today: localToday(), forecast, timeline, pastMonth: false, ...rest };
}
