import type { PeriodFacts } from '../../../domain/overview/PeriodFacts';
import { periodOverview } from '../../../domain/overview/periodOverview';
import { useSummaryLayout } from '../../../state/useSummaryLayout';
import { OverviewBlock } from './OverviewBlock';
import { OVERVIEW_ID } from './OVERVIEW_ID';

type Props = { facts: PeriodFacts; editing: boolean };

export function PeriodOverview({ facts, editing }: Props): React.JSX.Element | null {
  const hidden = useSummaryLayout().hidden.includes(OVERVIEW_ID);
  if (hidden && !editing) return null;
  return <OverviewBlock overview={periodOverview(facts)} editing={editing} hidden={hidden} />;
}
