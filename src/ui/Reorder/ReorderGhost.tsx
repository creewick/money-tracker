import type { Drag } from './Drag';
import { DragGhost } from './DragGhost';
import type { ReorderListProps } from './ReorderListProps';

type Props<T> = { list: ReorderListProps<T>; drag: Drag };

export function ReorderGhost<T extends { id: string }>(p: Props<T>): React.JSX.Element | null {
  const dragged = p.list.items.find((item) => item.id === p.drag.drag?.id);
  if (p.drag.drag === null || dragged === undefined) return null;
  return (
    <DragGhost drag={p.drag.drag} onOver={p.drag.over} onDrop={p.drag.drop}>
      {p.list.render(dragged)}
    </DragGhost>
  );
}
