import { GlassCard } from '../../../ui/GlassCard/GlassCard';
import type { ArrangedCard } from '../ArrangedCard';
import { HideBadge } from './HideBadge';

type Props = { item: ArrangedCard; editing: boolean };

export function ItemCard({ item, editing }: Props): React.JSX.Element {
  const card = editing ? { ...item.card, onOpen: undefined } : item.card;
  return (
    <>
      <GlassCard {...card} />
      {editing ? <HideBadge id={item.id} hidden={item.hidden} /> : null}
    </>
  );
}
