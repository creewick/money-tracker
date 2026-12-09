import { CardList } from '../../ui/GlassCard/CardList';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { Placeholder } from '../../ui/Placeholder/Placeholder';

const NOTHING_FOUND = 'Пока ничего заметно не изменилось.';

export function SubjectTrendsBody({
  cards,
}: {
  cards: readonly GlassCardProps[];
}): React.JSX.Element {
  return cards.length === 0 ? <Placeholder text={NOTHING_FOUND} /> : <CardList cards={cards} />;
}
