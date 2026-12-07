import { bindArg } from '../bindArg';
import type { Drag } from './Drag';
import type { ReorderListProps } from './ReorderListProps';
import { ReorderSlot } from './ReorderSlot';

type Item = { id: string };
type Render<T> = (item: T, index: number) => React.JSX.Element;

export function slotRenderer<T extends Item>(list: ReorderListProps<T>, drag: Drag): Render<T> {
  return (item, index) => {
    const slot = { id: item.id, index, drag, onRemove: bindArg(list.onRemove, item) };
    return (
      <ReorderSlot key={item.id} {...slot}>
        {list.render(item)}
      </ReorderSlot>
    );
  };
}
