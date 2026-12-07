import { ReorderGhost } from './ReorderGhost';
import type { ReorderListProps } from './ReorderListProps';
import { slotRenderer } from './slotRenderer';
import { useDrag } from './useDrag';

type Item = { id: string };

export function ReorderList<T extends Item>(props: ReorderListProps<T>): React.JSX.Element {
  const drag = useDrag(props.onMove);
  const slots = props.items.map(slotRenderer(props, drag));
  return <>{[...slots, <ReorderGhost key="ghost" list={props} drag={drag} />]}</>;
}
