import { AllHidden } from './AllHidden';
import { SummaryCardGrid } from './SummaryCardGrid';
import type { SummaryBodyProps } from './SummaryBodyProps';

export function SummaryItems({ entries, editing, onEdit }: SummaryBodyProps): React.JSX.Element {
  const items = editing ? entries : entries.filter(({ hidden }) => !hidden);
  if (items.length === 0) return <AllHidden onEdit={onEdit} />;
  return <SummaryCardGrid items={items} editing={editing} onEdit={onEdit} />;
}
