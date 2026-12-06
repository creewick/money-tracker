import type { ArrangedCard } from '../ArrangedCard';
import { AllHidden } from './AllHidden';
import { SummaryCardGrid } from './SummaryCardGrid';

type Props = { entries: readonly ArrangedCard[]; editing: boolean; onEdit: () => void };

export function SummaryBody({ entries, editing, onEdit }: Props): React.JSX.Element {
  const items = editing ? entries : entries.filter(({ hidden }) => !hidden);
  if (items.length === 0) return <AllHidden onEdit={onEdit} />;
  return <SummaryCardGrid items={items} editing={editing} onEdit={onEdit} />;
}
