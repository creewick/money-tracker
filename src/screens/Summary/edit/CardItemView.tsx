import type { ArrangedCard } from '../ArrangedCard';
import type { ItemContext } from './ItemContext';
import { LayoutTip } from './LayoutTip';
import { SummaryCardItem } from './SummaryCardItem';

type Props = { context: ItemContext; item: ArrangedCard };

export function CardItemView({ context, item }: Props): React.JSX.Element {
  const { items, editing, onEdit, drag } = context;
  const state = { index: items.indexOf(item), editing, dragging: item.id === drag.drag?.id };
  return (
    <>
      <SummaryCardItem item={item} {...state} onEdit={onEdit} onDragStart={drag.start} />
      {state.index === 0 && !editing && <LayoutTip />}
    </>
  );
}
