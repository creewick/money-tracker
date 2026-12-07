import type { ArrangedCard } from './ArrangedCard';
import type { SummaryInput } from './cards/SummaryInput';
import { EditableSummary } from './edit/EditableSummary';
import { OverviewSource } from './overview/OverviewSource';

type Props = { input: SummaryInput; entries: readonly ArrangedCard[] };

export function SummaryWithOverview({ input, entries }: Props): React.JSX.Element {
  return (
    <OverviewSource value={input}>
      <EditableSummary entries={entries} />
    </OverviewSource>
  );
}
