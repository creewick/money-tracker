import { samePeriod } from '../../../domain/period/samePeriod';
import { PeriodPill } from '../../../ui/PeriodPill/PeriodPill';
import type { PeriodChoice } from './PeriodChoice';
import { periodItems } from './periodItems';
import { PeriodTip } from './PeriodTip';
import { usePeriodSelect } from './usePeriodSelect';

export function SummaryPeriodPill({ period, periods }: PeriodChoice): React.JSX.Element {
  const index = periods.findIndex((entry) => samePeriod(entry, period));
  const onIndex = usePeriodSelect(periods);
  return (
    <>
      <PeriodPill items={periodItems(periods)} index={Math.max(0, index)} onIndex={onIndex} />
      <PeriodTip periods={periods} />
    </>
  );
}
