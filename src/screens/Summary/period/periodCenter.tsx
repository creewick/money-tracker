import type { ReactNode } from 'react';
import type { PeriodChoice } from './PeriodChoice';
import { SummaryPeriodPill } from './SummaryPeriodPill';

export function periodCenter(editing: boolean, choice: PeriodChoice): ReactNode {
  return editing ? undefined : <SummaryPeriodPill {...choice} />;
}
