import { CardStack } from './CardStack';
import { GlassCard } from './GlassCard';
import type { GlassCardProps } from './GlassCardProps';

export function CardColumn({ cards }: { cards: readonly GlassCardProps[] }): React.JSX.Element {
  return (
    <CardStack>
      {cards.map((card, index) => (
        <GlassCard key={card.id ?? card.title ?? index} {...card} />
      ))}
    </CardStack>
  );
}
