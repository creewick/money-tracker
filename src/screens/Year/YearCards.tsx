import { CardStack } from '../../ui/GlassCard/CardStack';
import { GlassCard } from '../../ui/GlassCard/GlassCard';
import type { YearData } from './YearData';
import { buildYearCards } from './buildYearCards';

export function YearCards({ data }: { data: YearData }): React.JSX.Element {
  return (
    <CardStack>
      {buildYearCards(data).map((card) => (
        <GlassCard key={card.id} {...card} />
      ))}
    </CardStack>
  );
}
