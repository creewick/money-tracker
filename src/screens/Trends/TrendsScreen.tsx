import { accountsState } from '../../state/accountsState';
import { useValueStore } from '../../state/useValueStore';
import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { NO_STATEMENTS, NOTHING_CHANGED } from './TREND_TEXTS';
import { useTrendCards } from './useTrendCards';

export function TrendsScreen(): React.JSX.Element {
  const hasAccounts = useValueStore(accountsState).length > 0;
  const cards = useTrendCards();
  const empty = <Placeholder text={hasAccounts ? NOTHING_CHANGED : NO_STATEMENTS} />;
  return (
    <Page title="Тренды" snug>
      {cards.length === 0 ? empty : <CardList cards={cards} />}
    </Page>
  );
}
