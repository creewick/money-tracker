import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { useSummaryCards } from './useSummaryCards';

export function SummaryScreen(): React.JSX.Element {
  return (
    <Page title="Сводка">
      <CardList cards={useSummaryCards()} />
    </Page>
  );
}
