import { SummaryOverview } from '../overview/SummaryOverview';
import { AllHidden } from './AllHidden';
import { SummaryCardGrid } from './SummaryCardGrid';
import type { SummaryBodyProps } from './SummaryBodyProps';

export function SummaryItems({ entries, editing, onEdit }: SummaryBodyProps): React.JSX.Element {
  const items = editing ? entries : entries.filter(({ hidden }) => !hidden);
  const header = [<SummaryOverview key="overview" editing={editing} />];
  if (items.length === 0) return <AllHidden header={header} onEdit={onEdit} />;
  return <SummaryCardGrid header={header} items={items} editing={editing} onEdit={onEdit} />;
}
