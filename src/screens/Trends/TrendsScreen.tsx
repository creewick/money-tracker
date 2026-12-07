import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { NOTHING_CHANGED } from './TREND_TEXTS';
import { useTrendCards } from './useTrendCards';

export function TrendsScreen(): React.JSX.Element {
  const cards = useTrendCards();
  return (
    <Page title="Тренды" snug>
      {cards.length === 0 ? <Placeholder text={NOTHING_CHANGED} /> : <CardList cards={cards} />}
    </Page>
  );
}
