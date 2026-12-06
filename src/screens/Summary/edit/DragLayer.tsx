import type { ArrangedCard } from '../ArrangedCard';
import { DragGhost } from './DragGhost';
import type { CardDrag } from './useCardDrag';

type Props = { items: readonly ArrangedCard[]; drag: CardDrag };

export function DragLayer({ items, drag }: Props): React.JSX.Element | null {
  const dragged = items.find((item) => item.id === drag.drag?.id);
  if (drag.drag === null || dragged === undefined) return null;
  return <DragGhost drag={drag.drag} card={dragged.card} onOver={drag.over} onDrop={drag.drop} />;
}
