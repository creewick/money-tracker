import { EditableSummary } from './edit/EditableSummary';
import { OverviewSource } from './overview/OverviewSource';
import { PeriodFactsContext } from './overview/PeriodFactsContext';
import type { SummaryContent } from './SummaryContent';
import { yearBodyOf } from './yearBodyOf';

export function SummaryWithOverview(content: SummaryContent): React.JSX.Element {
  const { input, facts, entries, choice } = content;
  return (
    <OverviewSource value={input}>
      <PeriodFactsContext value={facts}>
        <EditableSummary {...{ entries, choice, year: yearBodyOf(content) }} />
      </PeriodFactsContext>
    </OverviewSource>
  );
}
