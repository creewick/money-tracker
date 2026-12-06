import type { ArrangedCard } from '../ArrangedCard';
import type { ItemHandlers } from './ItemHandlers';
import { ItemFrame } from './ItemFrame';
import type { FrameState } from './ItemFrame';
import { useItemPress } from './useItemPress';

type Props = ItemHandlers & FrameState & { item: ArrangedCard };

export function SummaryCardItem({ item, onEdit, onDragStart, ...state }: Props): React.JSX.Element {
  const { ref, press } = useItemPress({ id: item.id, editing: state.editing, onEdit, onDragStart });
  return <ItemFrame item={item} frameRef={ref} press={press} {...state} />;
}
