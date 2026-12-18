import { useMerchants } from '../../state/useMerchants';
import { Page } from '../../ui/Page/Page';
import { yearSourceOf } from '../Year/yearSourceOf';
import { YearCards } from '../Year/YearCards';
import { PeriodOverview } from './overview/PeriodOverview';
import { SummaryPeriodPill } from './period/SummaryPeriodPill';
import type { SummaryContent } from './SummaryContent';

export function YearSummary({ input, choice, facts }: SummaryContent): React.JSX.Element {
  const source = yearSourceOf(input, useMerchants());
  return (
    <Page title="Сводка" center={<SummaryPeriodPill {...choice} />} snug>
      {facts === null ? null : <PeriodOverview facts={facts} editing={false} />}
      <YearCards key={choice.period.id} data={{ ...source, year: choice.period.id }} />
    </Page>
  );
}
