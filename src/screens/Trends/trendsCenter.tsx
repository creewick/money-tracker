import type { ReactNode } from 'react';
import type { PeriodChoice } from '../Summary/period/PeriodChoice';
import { SummaryPeriodPill } from '../Summary/period/SummaryPeriodPill';

export function trendsCenter(choice: PeriodChoice | null): ReactNode {
  return choice === null ? undefined : <SummaryPeriodPill {...choice} />;
}
