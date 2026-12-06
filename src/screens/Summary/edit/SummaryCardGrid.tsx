import { CardGrid } from '../../../ui/GlassCard/CardGrid';
import type { ArrangedCard } from '../ArrangedCard';
import { cardItemRenderer } from './cardItemRenderer';
import { DragLayer } from './DragLayer';
import { useCardDrag } from './useCardDrag';

type Props = { items: readonly ArrangedCard[]; editing: boolean; onEdit: () => void };

export function SummaryCardGrid({ items, editing, onEdit }: Props): React.JSX.Element {
  const drag = useCardDrag(items.map(({ id }) => id));
  const render = cardItemRenderer({ items, editing, onEdit, drag });
  return (
    <>
      <CardGrid items={items} render={render} />
      <DragLayer items={items} drag={drag} />
    </>
  );
}
