import type { ReactNode } from 'react';
import { CardGrid } from '../../../ui/GlassCard/CardGrid';
import type { ArrangedCard } from '../ArrangedCard';
import { cardItemRenderer } from './cardItemRenderer';
import { DragLayer } from './DragLayer';
import { useCardDrag } from './useCardDrag';

type Props = {
  header: ReactNode;
  items: readonly ArrangedCard[];
  editing: boolean;
  onEdit: () => void;
};

export function SummaryCardGrid({ header, items, editing, onEdit }: Props): React.JSX.Element {
  const drag = useCardDrag(items.map(({ id }) => id));
  const render = cardItemRenderer({ items, editing, onEdit, drag });
  return (
    <>
      <CardGrid header={header} items={items} render={render} />
      <DragLayer items={items} drag={drag} />
    </>
  );
}
