import { useSummaryLayout } from '../../../state/useSummaryLayout';
import { OverviewBlock } from './OverviewBlock';
import { OVERVIEW_ID } from './OVERVIEW_ID';
import { useOverview } from './useOverview';

export function SummaryOverview({ editing }: { editing: boolean }): React.JSX.Element | null {
  const overview = useOverview();
  const hidden = useSummaryLayout().hidden.includes(OVERVIEW_ID);
  if (overview === null || (hidden && !editing)) return null;
  return <OverviewBlock overview={overview} editing={editing} hidden={hidden} />;
}
