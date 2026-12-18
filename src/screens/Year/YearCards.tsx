import { CardList } from '../../ui/GlassCard/CardList';
import type { YearData } from './YearData';
import { buildYearCards } from './buildYearCards';

export function YearCards({ data }: { data: YearData }): React.JSX.Element {
  return <CardList cards={buildYearCards(data)} />;
}
