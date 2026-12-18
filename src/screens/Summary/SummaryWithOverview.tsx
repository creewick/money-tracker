import { EditableSummary } from './edit/EditableSummary';
import { OverviewSource } from './overview/OverviewSource';
import { PeriodFactsContext } from './overview/PeriodFactsContext';
import type { SummaryContent } from './SummaryContent';

export function SummaryWithOverview({ input, facts, ...rest }: SummaryContent): React.JSX.Element {
  return (
    <OverviewSource value={input}>
      <PeriodFactsContext value={facts}>
        <EditableSummary entries={rest.entries} choice={rest.choice} />
      </PeriodFactsContext>
    </OverviewSource>
  );
}
