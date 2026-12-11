import { GlassCard } from '../../../ui/GlassCard/GlassCard';
import type { Drag } from '../../../ui/Reorder/Drag';
import { DragGhost } from '../../../ui/Reorder/DragGhost';
import type { ArrangedCard } from '../ArrangedCard';

type Props = { items: readonly ArrangedCard[]; drag: Drag };

export function DragLayer({ items, drag }: Props): React.JSX.Element | null {
  const dragged = items.find((item) => item.id === drag.drag?.id);
  if (drag.drag === null || dragged === undefined) return null;
  return (
    <DragGhost drag={drag.drag} onOver={drag.over} onDrop={drag.drop}>
      <GlassCard {...dragged.card} size={dragged.size} onOpen={undefined} />
    </DragGhost>
  );
}
