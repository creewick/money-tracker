import { CardList } from '../../ui/GlassCard/CardList';
import { Page } from '../../ui/Page/Page';
import { TRENDS_PREVIEW_CARDS } from './trendsPreviewCards';

export function TrendsScreen(): React.JSX.Element {
  return (
    <Page title="Тренды">
      <CardList cards={TRENDS_PREVIEW_CARDS} />
    </Page>
  );
}
