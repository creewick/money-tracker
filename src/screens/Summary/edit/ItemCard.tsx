import { GlassCard } from '../../../ui/GlassCard/GlassCard';
import type { ArrangedCard } from '../ArrangedCard';
import { HideBadge } from './HideBadge';
import { ResizeArc } from './ResizeArc';

type Props = {
  item: ArrangedCard;
  editing: boolean;
  frameRef: React.RefObject<HTMLDivElement | null>;
};

export function ItemCard({ item, editing, frameRef }: Props): React.JSX.Element {
  const card = editing ? { ...item.card, onOpen: undefined } : item.card;
  return (
    <>
      <GlassCard {...card} size={item.size} />
      {editing ? <HideBadge id={item.id} hidden={item.hidden} /> : null}
      {editing ? <ResizeArc id={item.id} size={item.size} card={card} frameRef={frameRef} /> : null}
    </>
  );
}
