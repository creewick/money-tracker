import { useMerchants } from '../../state/useMerchants';
import { yearSourceOf } from '../Year/yearSourceOf';
import { YearCards } from '../Year/YearCards';
import { PeriodOverview } from './overview/PeriodOverview';
import type { SummaryContent } from './SummaryContent';

export function YearBody({ input, choice, facts }: SummaryContent): React.JSX.Element {
  const source = yearSourceOf(input, useMerchants());
  return (
    <>
      {facts === null ? null : <PeriodOverview facts={facts} editing={false} />}
      <YearCards key={choice.period.id} data={{ ...source, year: choice.period.id }} />
    </>
  );
}
