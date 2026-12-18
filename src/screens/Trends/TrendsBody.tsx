import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { CardList } from '../../ui/GlassCard/CardList';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { NOTHING_CHANGED } from './TREND_TEXTS';

type Props = { cards: readonly GlassCardProps[] };

export function TrendsBody({ cards }: Props): React.JSX.Element {
  if (cards.length === 0) return <Placeholder text={NOTHING_CHANGED} />;
  return <CardList cards={cards} />;
}
